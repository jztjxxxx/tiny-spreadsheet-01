import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env,F=Math.floor,EP=Date.UTC(1899,11,30),
er=e=>({e}),E=v=>v!==null&&typeof v==='object',
DV=er('#DIV/0!'),VL=er('#VALUE!'),RF=er('#REF!'),NM=er('#NAME?'),NA=er('#N/A'),NU=er('#NUM!'),CI=er('#CIRC!'),
fin=x=>Number.isFinite(x)?x:NU,
TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){let i=0;const nx=()=>{TOK.lastIndex=i;const m=TOK.exec(s);i=TOK.lastIndex;if(!m)return['o',''];
return m[1]!==undefined?['n',+m[1]]:m[2]!==undefined?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?['r',m[3].replaceAll('$','')]:m[4]!==undefined?['w',m[4].toUpperCase()]:['o',m[5]];};
let t=nx();const adv=()=>{const c=t;t=nx();return c;},op=v=>t[0]==='o'&&t[1]===v,
PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(mn){let a=atom();while(t[0]==='o'&&PR[t[1]]>=mn){const o=adv()[1];a=['b',o,a,ex(PR[o]+1)];}return a;}
function atom(){const u=adv();let a;
if(u[0]==='n'||u[0]==='s')a=['v',u[1]];
else if(u[0]==='r'){const p=u[1].split(':'),x=[p[0].charCodeAt(0)-64,+p[0].slice(1)];
if(p[1]===undefined)a=['r',x[0],x[1]];else{const y=[p[1].charCodeAt(0)-64,+p[1].slice(1)];
a=['R',Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])];}}
else if(u[0]==='w'){if(op('(')){adv();const as=[];if(!op(')')){as.push(ex(1));while(op(',')){adv();as.push(ex(1));}}adv();a=['c',u[1],as];}
else a=['w',u[1]];}
else if(u[1]==='('){a=ex(1);adv();}
else return['u',u[1],atom()];
while(op('%')){adv();a=['%',a];}return a;}
return ex(1);}
function run(text){const C=new Map();
for(const ln of text.split('\n'))if(ln){const j=ln.indexOf('\t'),ref=ln.slice(0,j),ct=ln.slice(j+1);
C.set(+ref.slice(1)*32+ref.charCodeAt(0)-64,ct[0]==='='?{f:1,a:parse(ct.slice(1)),ref}:{f:0,ref,
v:ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct});}
const fk=[...C.keys()].filter(k=>C.get(k).f),circ=new Set();
const deps=(x,st)=>{if(!Array.isArray(x))return;const k=x[0];
if(k==='r'){const g=x[2]*32+x[1],c=C.get(g);if(c&&c.f)st.add(g);}
else if(k==='R')for(const g of fk){const c=g%32,r=(g-c)/32;if(c>=x[1]&&c<=x[3]&&r>=x[2]&&r<=x[4])st.add(g);}
for(const y of x)deps(y,st);};
for(const k of fk){const st=new Set();deps(C.get(k).a,st);C.get(k).d=st;}
for(const k of fk){const sn=new Set(),sk=[...C.get(k).d];
while(sk.length){const x=sk.pop();if(x===k){circ.add(k);break;}if(!sn.has(x)){sn.add(x);sk.push(...C.get(x).d);}}}
function cv(c,r){const x=C.get(r*32+c);if(x===undefined)return null;if(!x.f)return x.v;if(circ.has(r*32+c))return CI;
if(x.m!==undefined)return x.m;const v=ev(x.a);return x.m=v===null?0:v;}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function tn(v){if(typeof v==='number')return v;if(v===null)return 0;if(E(v))return v;
if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m===null?VL:m[2]==='%'?+m[1]/100:+m[1];}
function tt(v){return typeof v==='string'?v:v===null?'':E(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15));}
function tb(v){if(typeof v==='boolean')return v;if(E(v))return v;if(v===null)return false;
if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VL;}
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function ord(a,b){const f=(x,y)=>x!==null?x:typeof y==='number'?0:typeof y==='string'?'':false;a=f(a,b);b=f(b,a);
const x=rk(a),y=rk(b);if(x!==y)return x-y;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
const ro=n=>n[0]==='R'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
function cf(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;}
function ns(A){const o=[];for(const a of A){const q=ro(a);
if(q)for(const v of cf(q)){if(E(v))return v;if(typeof v==='number')o.push(v);}
else{const v=tn(ev(a));if(E(v))return v;o.push(v);}}return o;}
function lk(v,L,t){let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||E(x)||rk(x)!==rk(v))continue;
const o=ord(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;}
const iv=a=>(v=>E(v)?v:Math.trunc(v))(tn(ev(a)));
function ev(n){const k=n[0];if(k==='v')return n[1];if(k==='r')return cv(n[1],n[2]);if(k==='R')return VL;
if(k==='w')return n[1]==='TRUE'?true:n[1]==='FALSE'?false:NM;
if(k==='u'&&n[1]==='+')return ev(n[2]);
if(k==='u'||k==='%'){const x=tn(ev(k==='u'?n[2]:n[1]));return E(x)?x:k==='%'?x/100:x===0?0:-x;}
if(k==='c')return call(n[1],n[2]);return bo(n[1],ev(n[2]),ev(n[3]));}
const CO={'=':o=>o===0,'<>':o=>o!==0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
function bo(op,a,b){if(op==='&'){const s=tt(a);if(E(s))return s;const t=tt(b);return E(t)?t:s+t;}
if(CO[op])return E(a)?a:E(b)?b:CO[op](ord(a,b));
const x=tn(a);if(E(x))return x;const y=tn(b);if(E(y))return y;
if(op==='/')return y===0?DV:fin(x/y);
if(op==='^'){const p=Math.pow(x,y);return x===0&&y<=0?(y<0?DV:NU):Number.isNaN(p)?NU:fin(p);}
return fin(op==='+'?x+y:op==='-'?x-y:x*y);}
function call(name,A){const L=A.length;switch(name){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{const xs=ns(A);if(!Array.isArray(xs))return xs;
let s=0,mn=xs[0],mx=xs[0];for(const x of xs){s+=x;if(x<mn)mn=x;if(x>mx)mx=x;}
if(name==='SUM')return fin(s);if(name==='AVERAGE')return xs.length?fin(s/xs.length):DV;
return xs.length?(name==='MIN'?mn:mx):0;}
case'COUNT':{let n=0;for(const a of A){const q=ro(a);
if(q){for(const v of cf(q))if(typeof v==='number')n++;}
else{const v=ev(a),t=typeof v;if(t==='number'||t==='boolean'||(t==='string'&&!E(tn(v))))n++;}}return n;}
case'IF':{if(L<2||L>3)return VL;const c=tb(ev(A[0]));return E(c)?c:c?ev(A[1]):L===3?ev(A[2]):false;}
case'VLOOKUP':{if(L<3||L>4)return VL;const v=ev(A[0]);if(E(v))return v;if(v===null)return NA;
const q=ro(A[1]);if(!q)return VL;const col=iv(A[2]);if(E(col))return col;
const ap=L===4?tb(ev(A[3])):true;if(E(ap))return ap;if(col<1)return VL;if(col>q[2]-q[0]+1)return RF;
const k=lk(v,cf([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?NA:cv(q[0]+col-1,q[1]+k);}
case'INDEX':{if(L<2||L>3)return VL;const q=ro(A[0]);if(!q)return VL;let row=iv(A[1]),col=1;if(E(row))return row;
if(L===3){col=iv(A[2]);if(E(col))return col;}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}
if(row<1||col<1)return VL;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return RF;return cv(q[0]+col-1,q[1]+row-1);}
case'MATCH':{if(L<2||L>3)return VL;const v=ev(A[0]);if(E(v))return v;if(v===null)return NA;
const q=ro(A[1]);if(!q)return VL;let t=L===3?iv(A[2]):1;if(E(t))return t;t=Math.sign(t);
if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,cf(q),t);return k<0?NA:k+1;}
case'CONCAT':{let s='';for(const a of A){const q=ro(a);
for(const v of q?cf(q):[ev(a)]){const t=tt(v);if(E(t))return t;s+=t;}}return s;}
case'LEFT':case'RIGHT':{if(L<1||L>2)return VL;const t=tt(ev(A[0]));if(E(t))return t;
const n=L===2?iv(A[1]):1;if(E(n))return n;if(n<0)return VL;
return name==='LEFT'?t.slice(0,n):n===0?'':t.slice(-n);}
case'LEN':{if(L!==1)return VL;const t=tt(ev(A[0]));return E(t)?t:t.length;}
case'DATE':{if(L!==3)return VL;const p=[];
for(const a of A){const x=iv(a);if(E(x))return x;p.push(x);}
if(p[0]<1900||p[0]>9999)return NU;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;
return s<61||s>2958465?NU:s;}
case'YEAR':case'MONTH':case'DAY':{if(L!==1)return VL;const n=tn(ev(A[0]));if(E(n))return n;const fn=F(n);
if(fn<61||fn>2958465)return NU;const d=new Date(EP+fn*864e5);
return name==='YEAR'?d.getUTCFullYear():name==='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}}
return NM;}
let out='';for(const[k,x]of C){if(!x.f)continue;const v=cv(k%32,k/32|0);
out+=x.ref+'\t'+(typeof v==='number'?''+v:typeof v==='string'?JSON.stringify(v):E(v)?v.e:v?'TRUE':'FALSE')+'\n';}
return out;}
for(const id of fs.readdirSync(IN)){fs.mkdirSync(OUT+'/'+id,{recursive:true});fs.writeFileSync(OUT+'/'+id+'/values.txt',run(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')));}
