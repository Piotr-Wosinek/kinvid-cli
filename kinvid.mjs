#!/usr/bin/env node
import {parseArgs} from 'node:util'
import {randomUUID} from 'node:crypto'
import {homedir} from 'node:os'
import {join,basename,extname,dirname} from 'node:path'
import {readFile,mkdir,writeFile,rm,rename,access} from 'node:fs/promises'
import {createReadStream,createWriteStream} from 'node:fs'
import {pipeline} from 'node:stream/promises'
import {setTimeout as delay} from 'node:timers/promises'

const config=join(homedir(),'.kinvid','key')
const api='https://kinvid.app'
const help=String.raw`Kinvid CLI 1.0.2 · Node 22+
  login [--stdin] | logout | balance | models list [--type image|video|audio|3d] | models show ID
  image|video|audio|3d|generate "prompt" --model ID [--resolution 2K] [--image FILE]
  compare "prompt" --models ID,ID | batch FILE.json | quote "prompt" --model ID
  jobs | status ID | wait ID | download ID [-o FILE] | library | personas | products | brands
  import URL [--scope single|set] | templates [fitting|marketing] | save NAME --job ID
  fitting --person @Lena --product ID [--who A] [--scene TEXT] [--consent]
  marketing --presentation auto|product|model --brand NAME --product FILE [--template ID] [--person @NAME]
  recreate JOB_ID | fitting --preset NAME | guide codex|claude|cursor
  --variant KEY --duration N --aspect 3:4 --voice ID --input slot=path --options JSON
  --data FILE.json (studio fields) --variants N --output PATH --key REQUEST_ID
  --json --no-wait --quote --lang pl
Quotes by default. To order, add --yes --max-credits N (total for one invocation).
Uploads precede quotes. Local Studio products are saved to your private library.
Use import for store URLs before ordering a fitting. See https://kinvid.app/cli`
const fail=m=>{throw Error(m)}
const string='type model models variant resolution duration aspect voice options output variants key job scope scene brand template preset data lang mode style persona presentation'.split(' ')
const multi=['person','product','image','input','who']
const bool=['stdin','help','json','no-wait','yes','quote','consent','version']
process.on('uncaughtException',e=>{console.error(e.message);process.exitCode=1})
const {values:o,positionals:[cmd,arg,...tail]}=parseArgs({allowPositionals:true,options:{
 ...Object.fromEntries(string.map(k=>[k,{type:'string'}])),
 ...Object.fromEntries(multi.map(k=>[k,{type:'string',multiple:true}])),
 ...Object.fromEntries(bool.map(k=>[k,{type:'boolean'}])),
 output:{type:'string',short:'o'},'max-credits':{type:'string'}
}})
if(o.presentation!==undefined && (cmd!=="marketing" || !["auto","product","model"].includes(o.presentation)))
 fail("Use marketing --presentation auto|product|model")
let token=process.env.KINVID_API_KEY?.trim()
const id=x=>/^[\w-]+$/.test(x||'')?x:fail('Invalid or missing ID')
const num=(n,min=1,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(+n)&&+n>=min&&+n<=max?+n:fail('Invalid number')
const info=x=>console.error(x)
const show=x=>console.log(JSON.stringify(x,null,o.json?0:2))
const jsonFile=async path=>JSON.parse(await readFile(path,'utf8'))
const order=o.yes&&!o.quote&&cmd!=='quote'
const budget=order?num(o['max-credits']??fail('Supply --max-credits'),0):0
const root=o.key??randomUUID()
if(!/^[a-zA-Z0-9_-]{1,60}$/.test(root))fail('Invalid --key')
async function request(path,body,more={},raw=false){
 const stream=body instanceof Object&&typeof body.pipe==='function'
 const res=await fetch(api+path,{method:body===undefined?'GET':'POST',redirect:'error',
   headers:{Authorization:'Bearer '+token,...(body===undefined?{}:{'content-type':stream?'application/octet-stream':'application/json'}),...more},
   signal:AbortSignal.timeout(300000),...(stream?{body,duplex:'half'}:{body:JSON.stringify(body)})})
 if(!res.ok){
   const err=await res.json().catch(()=>({}))
   fail('HTTP '+res.status+' '+(err.message||err.error||path))
 }
 return raw?res:res.json()
}
async function rpc(name,args={}){
 const r=await request('/mcp',{jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'kinvid_'+name,arguments:args}})
 const t=r.result?.content?.find(x=>x.type==='text')?.text
 if(r.error||r.result?.isError||!t)fail(r.error?.message||t||'MCP error')
 return JSON.parse(t)
}
async function login(){
 let key=''
 if(o.stdin){for await(const s of process.stdin)key+=s}
 else if(token)key=token
 else{
  const term=process.stdin
  if(!term.isTTY)fail('Use login --stdin')
  process.stderr.write('Kinvid API key (hidden): ')
  term.setRawMode(true)
  try{for await(const s of term){
   if(s.includes(3))fail('Cancelled')
   key+=s.toString().replace(/[^\x20-\x7e]/g,'')
   if(s.includes(13)||s.includes(10))break
  }}finally{term.setRawMode(false);term.pause();info('')}
 }
 token=key.trim()
 if(!token)fail('Empty key')
 const result=await request('/v1/balance')
 await mkdir(dirname(config),{recursive:true,mode:0o700})
 const tmp=config+'.'+randomUUID()
 await writeFile(tmp,token,{flag:'wx',mode:0o600})
 await rename(tmp,config)
 return result
}
async function upload(file,slot,as){
 const item=await request('/v1/inputs?slot='+id(slot),createReadStream(file),{'x-file-name':encodeURIComponent(basename(file))})
 if(!as)return item.id
 return (await request('/v1/inputs/'+id(item.id)+'/'+as+'?name='+encodeURIComponent(basename(file)),{})).id
}
const suffix={'image/jpeg':'jpg','image/webp':'webp','image/png':'png','video/mp4':'mp4','audio/mpeg':'mp3','audio/wav':'wav','model/gltf-binary':'glb','application/zip':'zip','text/plain':'txt'}
async function collect(j,index=0,multiple=false,force=false){
 const path='/v1/jobs/'+id(j.id)
 if(!force)info('kinvid wait '+j.id+' · '+(j.estimated_seconds??'?')+' s')
 if(!force&&o['no-wait'])return j
 const start=Date.now()
 while(!['succeeded','failed'].includes(j.status)){
   if(Date.now()-start>7200000)fail('Resume with kinvid wait '+j.id)
   await delay(3000)
   j=await request(path)
 }
 if(j.status==='failed')fail(j.error?.message||j.error||j.id)
 let file=o.output||id(j.id)+'.'+(suffix[j.mime]||'bin')
 if(multiple&&o.output){
   const ext=extname(file)
   file=ext?file.slice(0,-ext.length)+'-'+(index+1)+ext:join(file,id(j.id)+'.'+(suffix[j.mime]||'bin'))
 }
 await mkdir(dirname(file),{recursive:true})
 const r=await request(path+'/file',undefined,{},true)
 await pipeline(r.body,createWriteStream(file,{flags:'wx'}))
 return {id:j.id,model:j.model,file,mime:j.mime,credits:j.price_credits,status:j.status}
}
async function product(x){
 if(/^https?:/.test(x)){
  const q=await rpc('product_import',{page_link:x,scope:o.scope,quote_only:true})
  if(q.reused)return q.product.id
  fail(JSON.stringify({import_quote:q,next:'Run kinvid import "'+x+'" separately, then use product.id'}))
 }
 if(/^(stock|library|job):/.test(x))return x
 const local=await access(x).then(()=>true,()=>false)
 return local?'library:'+await upload(x,'image','library'):x
}
async function studio(){
 const fitting=cmd!=='marketing'
 const tool=fitting?'fitting_create':'marketing_create'
 const b=o.data?await jsonFile(o.data):{}
 if(!b||Array.isArray(b)||typeof b!=='object')fail('Expected Studio object')
 for(const field of ['max_total_credits','quote_only','idempotency_key','consent'])delete b[field]
 if(!fitting && o.presentation!==undefined)b.presentation=o.presentation
 if(!fitting && b.presentation==='product'){
  if(b.wardrobe)fail("Product-only presentation cannot use wardrobe")
  delete b.avatar_id
  delete b.actor_photo
  delete b.shoot
 }
 const products=[]
 for(const x of o.product||[])products.push(await product(x))
 if(fitting){
  if(cmd==='recreate')b.recreate_job_id=id(arg)
  if(o.preset)b.preset_name=o.preset
  if(o.person||products.length)b.wardrobe={...b.wardrobe,people:o.person||b.wardrobe?.people,products:products.length?products.map((id,i)=>({id,who:o.who?.[i]||'A'})):b.wardrobe?.products||[]}
 }else{
  if(o.template)b.template=o.template
  if(o.style)b.style=o.style
  if(o.person&&b.presentation!=='product')b.avatar_id=o.person[0]
  if(products.length===1&&!/^(library|job):/.test(products[0]))b.product_id=products[0]
  else if(products.length)b.product_sources=products
 }
 const text=[o.brand&&'Brand: '+o.brand,o.scene||b.text||(!fitting?arg:'')].filter(Boolean).join('\n')
 if(text)b.text=text
 if(o.mode)b.mode=o.mode
 if(o.aspect)b.aspect=o.aspect
 if(o.model)b.model=o.model
 if(o.lang)b.language=o.lang
 if(o.duration)b.seconds=num(o.duration)
 if(!fitting&&(o.resolution||o.variant))b.variant=o.variant||o.resolution
 const q=await rpc(tool,{...b,quote_only:true})
 if(!q.quote)fail(q.next||'Studio quote unavailable')
 const n=num(q.quote.total_credits,0)
 const count=num(o.variants??1,1,100)
 if(!order)return {quote:q.quote,next:q.next,orders:count,total_credits:n*count}
 if((fitting||b.avatar_id||b.wardrobe)&&!o.consent)fail('Confirm rights with --consent')
 if(n*count>budget)fail('Over budget: '+n*count)
 const out=[]
 for(let i=0;i<count;i++){
  const r=await rpc(tool,{...b,consent:!!o.consent,quote_only:false,max_total_credits:n,idempotency_key:root+'-'+i})
  if(!r.started)fail(JSON.stringify(r))
  for(const j of r.jobs)out.push(await collect(j,out.length,count*r.jobs.length>1))
  if(r.waiting||r.error){out.push({waiting:r.waiting,error:r.error,next:r.next});break}
 }
 return out
}

async function comparison(results){
 const dir=o.output?(extname(o.output)?dirname(o.output):o.output):'.'
 const file=join(dir,'kinvid-'+randomUUID()+'.html')
 const html=results.map(r=>{
  const tag=r.mime?.startsWith('video/')?'video':r.mime?.startsWith('audio/')?'audio':'img'
  const src=encodeURIComponent(basename(r.file))
  return '<figure><figcaption>'+id(r.model)+' · '+Number(r.credits)+' cr</figcaption><a href="'+src+'">'+src+'</a><'+tag+' controls loop src="'+src+'">'+(tag==='img'?'':'</'+tag+'>')+'</figure>'
 }).join('')
 await writeFile(file,'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kinvid</title><style>body{background:#10141b;color:white;font:18px system-ui;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))}figure{margin:12px}a{display:block;color:#86e9cc;font-size:13px;overflow-wrap:anywhere;margin:10px 0}img,video,audio{width:100%;max-height:80vh;object-fit:contain}</style>'+html,{flag:'wx'})
 info(file)
 return {comparison:file,results}
}

async function generate(){
 const catalog=(await request('/v1/models')).models
 const items=cmd==='batch'?await jsonFile(arg): (cmd==='compare'?(o.models||'').split(','):[o.model||({image:'muse-image-2',video:'muse-video-2','3d':'img-3d-trellis'})[cmd]]).map(model=>({model,prompt:arg||'',variant:o.variant||o.resolution,duration:o.duration?num(o.duration):undefined,aspect_ratio:o.aspect,voice:o.voice,persona_id:o.persona,options:o.options?JSON.parse(o.options):undefined}))
 if(!Array.isArray(items)||!items.length)fail('Expected a non-empty JSON array')
 const count=num(o.variants??1,1,100)
 if(items.length*count>100)fail('Maximum 100 jobs')
 const plans=[]
 for(const item of items){
  const m=catalog.find(x=>x.id===item.model)
  if(!m)fail('Unknown model. See kinvid models list')
  if(['image','video','audio','3d'].includes(cmd)&&(m.tool==='model-3d'?'3d':m.kind)!==cmd)fail('Wrong model type')
  const {images=[],files={},...body}=item
  const refs=[...images,...(o.image||[])]
  const slots={...files}
  for(const s of o.input||[]){
   const i=s.indexOf('=')
   if(i<1)fail('--input slot=file')
   slots[id(s.slice(0,i))]=s.slice(i+1)
  }
  if(m.tool&&refs.length){if(refs.length!==1||slots.image)fail('Use --input per slot');slots.image=refs.pop()}
  if(refs.length>Math.max(m.reference_images_max||0,m.refs_max||0))fail('Too many image references')
  for(const f of refs)await access(f)
  async function prepare(){
   const b=structuredClone(body)
   for(const [slot,path] of Object.entries(slots)){
    b.inputs??={}
    b.inputs[slot]=await upload(path,slot)
   }
   return b
  }
  const first=await prepare()
  const q=await request('/v1/quote',{...first,reference_images:[...(body.reference_images||[]),...refs.map(()=> 'pending')]})
  const cost=num(q.total_credits??q.price_credits,0)
  plans.push({q,cost,first,refs,prepare})
 }
 const total=plans.reduce((a,x)=>a+x.cost,0)*count
 const summary={total_credits:total,variants:count,quotes:plans.map(({q,first})=>({model:first.model,...q}))}
 if(!order)return summary
 if(total>budget)fail('Over budget: '+total)
 const results=[]
 for(const p of plans)for(let i=0;i<count;i++){
  const b=i?await p.prepare():p.first
  if(p.refs.length){
   b.reference_images??=[]
   for(const file of p.refs)b.reference_images.push(await upload(file,'image','reference'))
  }
  const j=await request('/v1/jobs',{...b,max_credits:p.cost},{'idempotency-key':root+'-'+results.length})
  results.push(await collect(j,results.length,plans.length*count>1))
 }
 if(cmd==='compare'&&!o['no-wait'])return comparison(results)
 return results
}
async function main(){
 if(o.version)return '1.0.2'
 if(!cmd||cmd==='help'||o.help)return help
 if(cmd==='guide'&&['codex','claude','cursor'].includes(arg))return readFile(new URL('./guides/'+arg+(['pl','es','pt','it','fr','de','ko','ja'].includes(o.lang)?'.'+o.lang:'')+'.md',import.meta.url),'utf8')
 if(cmd==='login')return login()
 if(cmd==='logout'){await rm(config,{force:true});return 'Local key deleted'}
 token||=(await readFile(config,'utf8').catch(()=>'' )).trim()
 if(!token)fail('Run kinvid login or set KINVID_API_KEY')
 if(order){
   info('Order key: '+root)
   if(o.output&&extname(o.output)&&await access(o.output).then(()=>true,()=>false))fail('Output file exists')
 }
 if(['balance','jobs','library'].includes(cmd))return request('/v1/'+cmd)
 if(cmd==='models'){
  const models=(await request('/v1/models')).models
  if(arg==='show')return models.find(x=>x.id===tail[0])||fail('Unknown model')
  const list=models.filter(m=>!o.type||o.type===(m.tool==='model-3d'?'3d':m.kind))
  return o.json?list:list.map(m=>m.id+'  '+m.variants.map(v=>v.key+' ~'+v.price_credits_per_unit_approx+' cr/'+v.price_unit).join(', ')).join('\n')
 }
 if(['wait','download','status'].includes(cmd)){
  const j=await request('/v1/jobs/'+id(arg))
  return cmd==='status'?j:collect(j,0,false,true)
 }
 if(cmd==='personas')return rpc('personas')
 if(cmd==='products'||cmd==='brands')return rpc('ad_'+cmd,cmd==='products'&&arg?{product_id:arg}:{})
 if(cmd==='templates')return rpc('studio_options',{studio:arg||'fitting',language:o.lang||'en'})
 if(cmd==='save')return rpc('fitting_template_save',{name:arg,job_id:id(o.job)})
 if(cmd==='import'){
  const b={page_link:arg,scope:o.scope}
  const q=await rpc('product_import',{...b,quote_only:true})
  if(q.choose||q.reused||!order)return q
  if(num(q.maximum_credits,0)>budget)fail('Over budget: '+q.maximum_credits)
  return rpc('product_import',{...b,max_total_credits:q.maximum_credits,set_urls:q.set_urls})
 }
 if(['marketing','fitting','recreate'].includes(cmd))return studio()
 if(['image','video','audio','3d','quote','generate','compare','batch'].includes(cmd))return generate()
 fail('Unknown command. Run kinvid --help')
}
main().then(result=>typeof result==='string'&&!o.json?console.log(result):show(result)).catch(e=>{info(e.message);process.exitCode=1})
