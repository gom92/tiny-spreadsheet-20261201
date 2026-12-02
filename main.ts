import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=e=>({e}),K=v=>v&&typeof v=='object',F=Math.floor,G=Math.trunc;
const V=E('#VALUE!'),U=E('#DIV/0!'),X=E('#REF!'),Y=E('#NAME?'),Z=E('#N/A'),J=E('#NUM!'),Q=E('#CIRC!');
const T=e=>{throw e};
let m,u;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){let t=[],x,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(x=R.exec(s)))t.push(x);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const g=x[3].replaceAll('$','').split(':'),p=at(g[0]),q=g[1]?at(g[1]):p;return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],g[1]?1:0]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,...a]}
const e=cmp();return i++,e};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
let cmp=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cmp=bin(cmp,o);
return cmp()}
function wb(text){
const cells=new Map;
for(const line of text.split('\n')){if(!line)continue;const[l,s]=line.split('\t'),[c,r]=at(l),x={c,r,ref:l};
if(s[0]==='=')x.a=parse(s.slice(1));
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(r*32+c,x)}
const fs=[...cells.values()].filter(x=>x.a);
const nm=(n,q)=>{for(const v of n){if(Array.isArray(v))typeof v[0]==='string'?nm(v,q):q.push(v)}};
for(const f of fs){const q=[];nm(f.a,q);const o=new Set;
for(const w of q)for(const y of fs)if(y.c>=w[0]&&y.c<=w[2]&&y.r>=w[1]&&y.r<=w[3])o.add(y);
f.d=[...o]}
const circ=new Set;
for(const f of fs){const s=new Set,st=f.d.slice();while(st.length){const y=st.pop();if(y===f){circ.add(f);break}if(!s.has(y)){s.add(y);st.push(...y.d)}}}
const tr=f=>{try{return f()}catch(e){return e}};
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))throw Q;if(x.v===undefined)x.v=tr(()=>ev(x.a))??0;if(K(x.v))throw x.v;return x.v};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i;
const tn=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:T(V);
const nt=n=>''+ +n.toPrecision(15);
const tx=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':nt(v);
const tb=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())==='TRUE'||u==='FALSE'?u[0]==='T':T(V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const od=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=df(b);if(b===null)b=df(a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(tr(()=>get(c,r)));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(K(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(tn(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||K(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k}else if(t)break}return f};
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
const fn=x=>Number.isFinite(x)?x:T(J);
const sm=a=>{let s=0,n=0;for(const y of ns(a))s+=y,n++;return[s,n]};
const ex=(a,h)=>{const x=ns(a);let n=x.length?x[0]:0;for(const y of x)if(h?y>n:y<n)n=y;return n};
const FN={
SUM:a=>fn(sm(a)[0]),
AVERAGE:a=>{const[s,n]=sm(a);return n?fn(s/n):T(U)},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);
if(q){for(const v of co(q))if(typeof v=='number')n++}
else{const v=tr(()=>ev(x));if(v===+v||v===!0||v===!1||typeof v=='string'&&NT.test(v))n++}}return n},
IF:a=>{if(!ct(a,2,3))T(V);const c=tb(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))T(V);const v=ev(a[0]);if(v===null)T(Z);const q=rc(a[1]);if(!q)T(V);
const c=G(tn(ev(a[2]))),p=a.length===4?tb(ev(a[3])):true;
if(c<1)T(V);if(c>q[2]-q[0]+1)T(X);
const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);
if(k<0)T(Z);return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ct(a,2,3))T(V);const q=rc(a[0]);if(!q)T(V);
let r=G(tn(ev(a[1]))),c=1;
if(a.length===3)c=G(tn(ev(a[2])));
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)T(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T(X);
return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ct(a,2,3))T(V);const v=ev(a[0]);if(v===null)T(Z);const q=rc(a[1]);if(!q)T(V);
let t=1;if(a.length===3)t=Math.sign(G(tn(ev(a[2]))));
if(q[1]!==q[3]&&q[0]!==q[2])T(Z);const k=lk(v,co(q),t);return k<0?T(Z):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){if(K(v))throw v;s+=tx(v)}}return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(!ct(a,1,1))T(V);return tx(ev(a[0])).length},
DATE:a=>{if(!ct(a,3,3))T(V);
const y=G(tn(ev(a[0]))),n=G(tn(ev(a[1]))),d=G(tn(ev(a[2])));
if(y<1900||y>9999)T(J);
const o=y*12+(n-1),yy=F(o/12),s=Date.UTC(yy,o-yy*12,1)/864e5+25569+(d-1);
return s<61||s>2958465?T(J):s},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2)};
function side(a,l){if(!ct(a,1,2))T(V);const t=tx(ev(a[0]));const n=a.length===2?G(tn(ev(a[1]))):1;if(n<0)T(V);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){if(!ct(a,1,1))T(V);const n=F(tn(ev(a[0])));if(n<61||n>2958465)T(J);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const H={l:n=>n[1],g:n=>n[2]?T(V):get(n[1][0],n[1][1]),m:()=>T(Y),u:n=>{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return -x||0},p:n=>tn(ev(n[1]))/100,f:n=>{const f=FN[n[1]];return f?f(n.slice(2)):T(Y)},b:n=>bn(n[1],ev(n[2]),ev(n[3]))};
function ev(n){return H[n[0]](n)}
function bn(o,a,b){
if(o==='&')return tx(a)+tx(b);
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){const d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=tn(a),y=tn(b);
if(o==='/')return y===0?T(U):fn(x/y);
if(o==='^'){const p=Math.pow(x,y);if(x===0&&y<0)T(U);if(x===0&&y===0)T(J);return Number.isNaN(p)?T(J):fn(p)}
return fn(o==='+'?x+y:o==='-'?x-y:x*y)}
const fm=v=>K(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
return fs.map(f=>f.ref+'\t'+fm(tr(()=>get(f.c,f.r)))+'\n').join('')}
for(const id of B(I).sort())A(O+'/'+id,{recursive:true}),D(O+'/'+id+'/values.txt',wb(C(I+'/'+id+'/workbook.txt','utf8')));
