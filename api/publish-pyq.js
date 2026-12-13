const {timingSafeEqual,createHash}=require('node:crypto');
const ROOT='https://api.github.com/repos/samx/samX-Papers';
const subjects=new Set(['physics-i','physics-ii','chemistry','maths','beee','pps','workshop','english','uhv','iot']);
const months=new Set('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '));
const catalogPath='pyqs/studio-catalog.json';
function equal(a,b){return timingSafeEqual(createHash('sha256').update(a).digest(),createHash('sha256').update(b).digest());}
module.exports=async function(req,res){
res.setHeader('Cache-Control','no-store');
if(req.method!=='POST')return res.status(405).json({error:'POST required.'});
const key=process.env.PYQ_ADMIN_KEY,token=process.env.PYQ_GITHUB_TOKEN;
if(!key||key.length<32||!token)return res.status(503).json({error:'Publishing is disabled until the owner configures server credentials.'});
const auth=String(req.headers.authorization||'');
if(!auth.startsWith('Bearer ')||!equal(auth.slice(7),key))return res.status(401).json({error:'Invalid admin key.'});
const origin=req.headers.origin;if(origin){try{if(new URL(origin).host!==req.headers.host)return res.status(403).json({error:'Cross-origin request refused.'});}catch{return res.status(403).json({error:'Invalid origin.'});}}
let b=req.body;try{if(typeof b==='string')b=JSON.parse(b);}catch{return res.status(400).json({error:'Invalid JSON.'});}
if(!b||!subjects.has(b.subject)||!months.has(b.month)||!Number.isInteger(b.year)||b.year<1900||b.year>2100||!Number.isInteger(b.sem)||b.sem<1||b.sem>8||typeof b.code!=='string'||!b.code.trim()||b.code.length>80||/[\x00-\x1f\x7f]/.test(b.code))return res.status(400).json({error:'Invalid paper metadata.'});
const match=typeof b.image==='string'&&b.image.match(/^data:image\/webp;base64,([A-Za-z0-9+/]+={0,2})$/);
if(!match||match[1].length>3333336)return res.status(400).json({error:'Expected WebP of at most 2.5 MB.'});
const buf=Buffer.from(match[1],'base64');if(buf.length>2500000||buf.length<20||buf.toString('ascii',0,4)!=='RIFF'||buf.toString('ascii',8,12)!=='WEBP')return res.status(400).json({error:'Invalid WebP image.'});
const slug=b.code.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,55)||'paper';
const id='studio-'+b.subject+'-'+b.sem+'-'+b.year+'-'+b.month.toLowerCase()+'-'+slug,path='pyqs/studio-images/'+id+'.webp';
async function gh(p,method='GET',body){const r=await fetch(ROOT+p,{method,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'SamX-PYQ-Studio','Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok){const e=Error('GitHub request failed');e.status=r.status;throw e;}return r.json();}
try{const ref=await gh('/git/ref/heads/main'),parent=ref.object.sha,head=await gh('/git/commits/'+parent),doc=await gh('/contents/'+catalogPath+'?ref='+parent),catalog=JSON.parse(Buffer.from(doc.content,'base64').toString('utf8'));if(!Array.isArray(catalog.papers))throw Error('Invalid catalogue');
if(catalog.papers.some(p=>p.publicId===id))return res.status(409).json({error:'This studio paper already exists. No overwrite was made.'});
const entry={subject:b.subject,sem:String(b.sem),year:b.year,month:b.month,code:b.code.trim(),publicId:id,image:'studio-images/'+id+'.webp'};
const blob=await gh('/git/blobs','POST',{content:match[1],encoding:'base64'});
const tree=await gh('/git/trees','POST',{base_tree:head.tree.sha,tree:[{path,mode:'100644',type:'blob',sha:blob.sha},{path:catalogPath,mode:'100644',type:'blob',content:JSON.stringify({papers:[...catalog.papers,entry]},null,2)+'\n'}]});
const commit=await gh('/git/commits','POST',{message:'Publish PYQ: '+id,tree:tree.sha,parents:[parent]});await gh('/git/refs/heads/main','PATCH',{sha:commit.sha,force:false});return res.status(201).json({commit:commit.sha,id});
}catch(e){return res.status(e.status===409||e.status===422?409:502).json({error:'Publishing was not confirmed. '+(e.status===409||e.status===422?'Branch may have changed; check catalogue and retry.':'Check server GitHub token and repository configuration.')});}
};