const express=require('express'),crypto=require('crypto'),fs=require('fs'),path=require('path');
const SECRET=process.env.SECRET||crypto.randomBytes(24).toString('hex');
const DB=process.env.DB||path.join(__dirname,'data.json');
const SUBJ=['Maths','Science','English','Tamil'],CATS=['Academic','Personal','Bullying','Financial'];
const STAFF=['Teacher','Admin'];
// Demo accounts (fictional). Replace with a real user table before any real use.
const USERS={admin:'Admin',teacher:'Teacher',parent:'Parent',mentor:'Mentor',student:'Student'};
const hash=p=>crypto.scryptSync(p,'ilp-demo-salt',32);
const DEMO_HASH=hash(process.env.DEMO_PASSWORD||'demo123');
const PARENT_CHILD=1; // parent account is linked to child 1

function load(){try{return JSON.parse(fs.readFileSync(DB,'utf8'))}catch{return require('./seed')()}}
let db=load();
const persist=()=>fs.writeFileSync(DB,JSON.stringify(db));

const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const sign=s=>crypto.createHmac('sha256',SECRET).update(s).digest('base64url');
const makeToken=(u,role)=>{const p=b64({u,role,exp:Date.now()+8*3600e3});return p+'.'+sign(p)};
function readToken(t){try{const[p,s]=t.split('.');const a=Buffer.from(sign(p)),b=Buffer.from(s);if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return null;const d=JSON.parse(Buffer.from(p,'base64url'));return d.exp>Date.now()?d:null}catch{return null}}

const app=express();app.use(express.json({limit:'200kb'}));
app.use(express.static(path.join(__dirname,'..','public')));
const auth=(req,res,next)=>{const u=readToken((req.headers.authorization||'').replace('Bearer ',''));if(!u)return res.status(401).json({error:'auth'});req.user=u;next()};

app.post('/api/login',(req,res)=>{const{user,pass}=req.body||{};const role=USERS[String(user||'').toLowerCase()];
 const ok=role&&crypto.timingSafeEqual(hash(String(pass||'')),DEMO_HASH);
 if(!ok)return res.status(401).json({error:'bad credentials'});res.json({token:makeToken(user.toLowerCase(),role),role})});

// Role-filtered view: least privilege, no private data leaves the server unless the role needs it.
function view(u){const d=JSON.parse(JSON.stringify(db));delete d.applied;
 if(u.role==='Student')d.children=[];
 if(u.role==='Parent')d.children=d.children.filter(c=>c.id===PARENT_CHILD);
 if(u.role==='Mentor'||u.role==='Student')d.children.forEach(c=>c.health=[]);
 if(!STAFF.includes(u.role))d.sup=[];
 else d.sup=d.sup.map(r=>({ref:r.ref,c:r.c,t:r.t,st:r.st,anon:r.anon,by:r.anon?undefined:r.by}));
 return{...d,role:u.role,user:u.u}}
app.get('/api/state',auth,(req,res)=>res.json(view(req.user)));
app.get('/api/support/:ref',auth,(req,res)=>{const r=db.sup.find(x=>x.ref===req.params.ref);r?res.json({st:r.st}):res.status(404).json({error:'not found'})});

const canSee=(u,c)=>c&&(u.role!=='Parent'||c.id===PARENT_CHILD)&&u.role!=='Student';
function apply(o,u){
 if(!o||typeof o!=='object'||typeof o.oid!=='string')return{err:'invalid op'};
 if(db.applied.includes(o.oid))return{ok:true,dup:true}; // idempotent: safe to retry sync
 const c=db.children.find(x=>x.id==o.id);const role=u.role;let r;
 switch(o.k){
  case'score':if(!['Teacher','Mentor','Admin'].includes(role))return{err:'not allowed'};
   if(!canSee(u,c))return{err:'child not found'};
   if(!SUBJ.includes(o.s)||!Number.isFinite(o.v)||o.v<0||o.v>100)return{err:'invalid score'};
   c.scores[o.s].push(o.v);break;
  case'obs':if(role==='Student')return{err:'not allowed'};
   if(!canSee(u,c))return{err:'child not found'};
   if(typeof o.t!=='string'||!o.t.trim()||o.t.length>500)return{err:'invalid observation'};
   c.notes.push({by:role,t:o.t.trim()});break;
  case'transfer':if(!STAFF.includes(role))return{err:'not allowed'};
   if(!c)return{err:'child not found'};
   if(typeof o.school!=='string'||!o.school.trim()||o.school.length>120)return{err:'invalid school'};
   c.hist.push({school:c.school,to:new Date().toISOString().slice(0,7)});c.school=o.school.trim();break;
  case'child':if(!STAFF.includes(role))return{err:'not allowed'};
   if(typeof o.name!=='string'||!o.name.trim()||o.name.length>80)return{err:'invalid name'};
   {const sc={};SUBJ.forEach(s=>sc[s]=[]);db.children.push({id:db.children.length+1,name:o.name.trim(),grade:6,school:'Govt Middle School, Erode',lang:'Tamil',hist:[],scores:sc,notes:[],health:[],att:[]})}break;
  case'sup':if(!CATS.includes(o.c))return{err:'invalid category'};
   if(typeof o.t!=='string'||o.t.trim().length<5||o.t.length>2000)return{err:'invalid text'};
   if(!/^SUP-[A-Z0-9]{6}$/.test(o.ref||'')||db.sup.some(x=>x.ref===o.ref))return{err:'invalid reference'};
   db.sup.push({ref:o.ref,c:o.c,t:o.t.trim(),st:'New',anon:!!o.anon,by:o.anon?undefined:u.u});break;
  case'supstatus':if(!STAFF.includes(role))return{err:'not allowed'};
   r=db.sup.find(x=>x.ref===o.ref);if(!r||!['New','In review','Resolved'].includes(o.st))return{err:'invalid update'};
   r.st=o.st;break;
  default:return{err:'unknown operation'}}
 db.applied.push(o.oid);if(db.applied.length>5000)db.applied.shift();return{ok:true}}
app.post('/api/ops',auth,(req,res)=>{const ops=Array.isArray(req.body)?req.body.slice(0,100):[];
 const results=ops.map(o=>apply(o,req.user));persist();res.json({results})});

const PORT=process.env.PORT||3000;
if(require.main===module)app.listen(PORT,()=>console.log('http://localhost:'+PORT));
module.exports=app;
