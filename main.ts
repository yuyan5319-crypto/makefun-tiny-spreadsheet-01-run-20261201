import*as f from'node:fs';
const E=e=>({e}),G=v=>v?.e;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/g;
const C=s=>[s.charCodeAt()-64,+s.slice(1)];
const sr=(z,a)=>a.some(t=>t[3]&&(q=>z.c>=q[0]&&z.c<=q[2]&&z.r>=q[1]&&z.r<=q[3])(RG(t[3])));
const RG=s=>{const g=s.replaceAll('$','').split(':'),a=C(g[0]),b=C(g[1]||g[0]);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),g.length<2];};
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s;
const UD=(y,m,d)=>new Date(0).setUTCFullYear(y,m,d),EP=UD(1899,11,30),D=864e5;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let Q;
const tn=v=>typeof v=='number'?v:v===null?0:G(v)?v:typeof v=='boolean'?+v:(Q=NT.exec(v))?+Q[1]/(Q[2]?100:1):E('#VALUE!');
const tt=v=>typeof v=='string'?v:v===null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:G(v)?v:v===null?false:typeof v=='number'?!!v:(Q=v.toUpperCase())=='TRUE'?true:Q=='FALSE'?false:E('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{a=a??[0,'',false][rk(b)];b=b??[0,'',false][rk(a)];const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const fi=x=>isFinite(x)?x:E('#NUM!');
function wb(t){return t.split('\n').filter(L=>L).map(L=>{const[k,s]=L.split('\t');return{k,f:s[0]=='='?s.slice(1):null,c:k.charCodeAt()-64,r:+k.slice(1),s};});}
function run(cells){
const at=[];
for(const z of cells){const g=z.f!==null,a=g?[...z.f.matchAll(R)]:null;at[z.r*32+z.c]={f:g,a,s:g?sr(z,a):0,v:g?undefined:cf(z.s)};}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.b||x.s)return E('#CIRC!');if(x.v===undefined){x.b=1;x.v=A(PE(x.a));x.b=0;}return x.v===null?0:x.v;};
const rc=r=>r?.[0]=='R'?r[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const ns=as=>{const o=[];for(const a of as){const q=rc(a),vs=q?co(q):[tn(A(a))];for(const v of vs)if(G(v))return v;else if(typeof v=='number')o.push(v);}return o;};
const lk=(v,L,t)=>{let k=-1;for(let i=0;i<L.length;i++){const x=L[i];if(x==null||G(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(!t){if(!o)return i;}else if(t>0?o<=0:o>=0)k=i;else break;}return k;};
const W=a=>{const v=tn(A(a));return G(v)?v:Math.trunc(v);};
const A=r=>!r?E('#VALUE!'):r[0]=='R'?(r[1][4]?cv(r[1][0],r[1][1]):E('#VALUE!')):r[1];
const sd=(a,l)=>{const t=tt(A(a[0]));if(G(t))return t;const q=a.length==2?W(a[1]):1;if(G(q))return q;return q<0?E('#VALUE!'):l?t.slice(0,q):q?t.slice(-q):'';};
const pt=(a,k)=>{let q=tn(A(a[0]));if(G(q))return q;if((q=Math.floor(q))<61||q>2958465)return E('#NUM!');const d=new Date(EP+q*D);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const ag=(a,g)=>{const x=ns(a);return G(x)?x:g(x);};
const F={
SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):E('#DIV/0!')),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,r)=>{const q=rc(r);if(q)return n+co(q).filter(v=>typeof v=='number').length;const v=A(r);return n+ +(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!G(tn(v)));},0),
IF:a=>{const c=tb(A(a[0]));if(G(c))return c;return c?A(a[1]):a.length==3?A(a[2]):false;},
VLOOKUP:(a,q=rc(a[1]))=>{const v=A(a[0]);if(G(v))return v;if(v===null)return E('#N/A');if(!q)return E('#VALUE!');const z=W(a[2]);if(G(z))return z;const b=a.length==4?tb(A(a[3])):true;if(G(b))return b;if(z<1)return E('#VALUE!');if(z>q[2]-q[0]+1)return E('#REF!');const k=lk(v,co([q[0],q[1],q[0],q[3]]),b?1:0);if(k<0)return E('#N/A');return cv(q[0]+z-1,q[1]+k);},
INDEX:(a,q=rc(a[0]))=>{if(!q)return E('#VALUE!');let r=W(a[1]);if(G(r))return r;let z=1;if(a.length==3){z=W(a[2]);if(G(z))return z;}else if(q[1]==q[3]&&q[2]>q[0]){z=r;r=1;}if(r<1||z<1)return E('#VALUE!');if(r>q[3]-q[1]+1||z>q[2]-q[0]+1)return E('#REF!');return cv(q[0]+z-1,q[1]+r-1);},
MATCH:(a,q=rc(a[1]))=>{const v=A(a[0]);if(G(v))return v;if(v===null)return E('#N/A');if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=W(a[2]);if(G(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=lk(v,co(q),t);return k<0?E('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const v of a.flatMap(r=>{const q=rc(r);return q?co(q):[A(r)];})){const t=tt(v);if(G(t))return t;s+=t;}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tt(A(a[0]));return G(t)?t:t.length;},
DATE:a=>{const p=a.map(W),e=p.find(G);if(e)return e;const[y,q,d]=p;const s=(UD(y,q-1,1)+(d-1)*D-EP)/D;if(s<61||s>2958465)return E('#NUM!');return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){
if(o=='&'){const s=tt(a);if(G(s))return s;const t=tt(b);return G(t)?t:s+t;}
if(o[0]>'/'&&o[0]<'^'){if(G(a))return a;if(G(b))return b;const q=od(a,b);return o=='='?q==0:o=='<>'?q!=0:q<0?o[0]=='<':q>0?o[0]=='>':o.length>1;}
const x=tn(a);if(G(x))return x;const y=tn(b);if(G(y))return y;
if(o=='/')return y==0?E('#DIV/0!'):fi(x/y);
if(o!='^')return fi(o=='+'?x+y:o=='-'?x-y:x*y);
if(x==0)return y==0?E('#NUM!'):y<0?E('#DIV/0!'):0;
return fi(x**y);}
function PE(t){let i=0,z;
function X(p){let v=t[i++],a;
if(v[5]=='('){a=X(0);i++;}
else if(v[5]=='-'||v[5]=='+'){const x=A(X(6));a=['V',v[5]=='+'?x:((z=tn(x)),G(z)?z:-z||0)];}
else if(v[1]||v[2])a=['V',v[1]?+v[1]:v[2].slice(1,-1).replaceAll('""','"')];
else if(v[3])a=['R',RG(v[3])];
else if(v[4]){const w=v[4].toUpperCase();if(t[i]&&t[i][5]=='('){i++;const A2=[];for(;t[i][5]!=')';t[i][5]==','&&i++)A2.push(X(0));i++;a=['V',F[w]?F[w](A2):E('#NAME?')];}else a=['V',w=='TRUE'?true:w=='FALSE'?false:E('#NAME?')];}
for(;;){const w=t[i];if(!w||!w[5])break;const o=w[5],b=+'1112334456'['=<>&+-*/^%'.indexOf(o[0])];if(!b||b<p)break;i++;if(o=='%'){a=['V',((z=tn(A(a))),G(z)?z:z/100)];continue;}a=['V',bn(o,A(a),A(X(b+1)))];}
return a;}
return X(0);}
const fv=v=>G(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v??0);
return cells.filter(z=>z.f).map(z=>z.k+'\t'+fv(cv(z.c,z.r))).join('\n');}
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of f.readdirSync(I).sort()){const o=run(wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',o&&o+'\n');}
