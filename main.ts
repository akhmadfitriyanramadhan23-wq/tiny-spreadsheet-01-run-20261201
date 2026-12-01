const fs=require('fs');
const V=['#VALUE!'],W=['#N/A'],R=['#REF!'],U=['#NUM!'],D=['#DIV/0!'],G=['#NAME?'],Q=['#CIRC!'],K0=Date.UTC(1899,11,31);
const E=v=>v&&typeof v=='object';
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const N=v=>{if(typeof v=='number')return v;if(typeof v!='string')return E(v)?v:v==null?0:v?1:0;let t=v.trim(),p=t.endsWith('%'),x;if(p)t=t.slice(0,-1);if(!/^[+-]?[\d.eE]+$/.test(t)||isNaN(x=+t))return V;return p?x/100:x}
const T=v=>{if(typeof v=='string'||E(v))return v;if(v==null)return '';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
const B=v=>{if(E(v))return v;if(typeof v!='string')return!!v;return{true:1,false:0}[v.toLowerCase()]??V}
function cmp(a,b){a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function lk(v,cs,t){let b=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c==null||E(c)||typeof c!=typeof v)continue;let k=cmp(c,v);if(!t){if(!k)return i}else{if(t==1?k>0:k<0)break;b=i}}return b}
let A,J,C,CY;
const tk=s=>s.match(/"([^"]|"")*"|\$?[a-z]+\$?\d*|\d+(\.\d+)?|<>|<=|>=|[&+*/^%(),:=<>-]/gi)||[]
const pk=()=>A[J],nx=()=>A[J++];
const prim=()=>{let t=nx()||'';if(t=='('){let n=ex(1);J++;return n}if(t[0]=='"')return['s',t.slice(1,-1).replace(/""/g,'"')];if(/^\d/.test(t))return['n',+t];if(pk()=='('){J++;let a=[];while(pk()!=')')a.push(ex(1)),pk()==','&&J++;J++;return['c',t.toUpperCase(),a]}let u=t.toUpperCase().replace(/\$/g,''),n;if(/^[A-Z]\d+$/.test(u)&&(n=+u.slice(1))>0&&n<1e3){if(pk()==':'){J++;let g=nx().toUpperCase().replace(/\$/g,''),a=u.charCodeAt(0),b=g.charCodeAt(0),c=+u.slice(1),d=+g.slice(1),k=[],r,e;for(r=c<d?c:d;r<=(c>d?c:d);r++)for(e=a<b?a:b;e<=(a>b?a:b);e++)k.push(String.fromCharCode(e)+r);return['R',k,Math.abs(c-d)+1,Math.abs(a-b)+1]}return['r',u]}return u=='TRUE'||u=='FALSE'?['b',u=='TRUE']:['e',G]}
const un=()=>{let o=pk();if(o=='-'||o=='+')return J++,o=='-'?['u',un()]:un();let n=prim();while(pk()=='%')J++,n=['p',n];return n}
const ex=m=>{let l=un();for(;;){let o=pk(),q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}[o];if(!q||q<m)return l;J++;l=['o',o,l,ex(q+1)]}}
const cv=k=>{let c=C[k];if(!c)return null;if(!c.f||CY[k])return c.f?Q:c.v;return'v'in c?c.v:c.v=ev(c.f)}
const rc2=n=>n[0]=='r'?[[n[1]],1,1]:n[0]=='R'?[n[1],n[2],n[3]]:null;
const tn=v=>{let x=N(ev(v));return E(x)?x:Math.trunc(x)}
const wk=(a,f)=>{for(let g of a){let H=rc2(g),r;if(H)for(let k of H[0]){if(E(r=f(cv(k),1)))return r}else if(E(r=f(ev(g),0)))return r}}
const Y=(f,a)=>{let s=0,n=0,mn=0,mx=0,e=wk(a,(v,r)=>{if(E(v))return v;if(!r)v=N(v);if(E(v))return v;if(r&&typeof v!='number')return;s+=v;if(!isFinite(s))return U;n++;mn=n<2||v<mn?v:mn;mx=n<2||v>mx?v:mx});return e?e:f=='SUM'?s:f=='AVERAGE'?n?s/n:D:f=='MIN'?n?mn:0:n?mx:0};
const Z=(f,a)=>{let t=T(ev(a[0]));if(E(t))return t;let n=a.length>1?tn(a[1]):1;if(E(n))return n;if(n<0)return V;return f=='LEFT'?t.slice(0,n):t.slice(-n||t.length)};
const O=(f,a)=>{let s=N(ev(a[0]));if(E(s))return s;if((s=Math.floor(s))<61||s>2958465)return U;let t=new Date(K0+(s-1)*864e5);return f=='YEAR'?t.getUTCFullYear():f=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()};
const F={SUM:Y,AVERAGE:Y,MIN:Y,MAX:Y,COUNT:(f,a)=>{let c=0;wk(a,(v,r)=>{if(E(v))return;if(typeof v=='number'||!r&&(typeof v=='boolean'||typeof v=='string'&&!E(N(v))))c++});return c},IF:(f,a)=>{let c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false},CONCAT:(f,a)=>{let s='',e=wk(a,(v,r)=>{if(E(v))return v;s+=T(v)});if(e)return e;return s},LEFT:Z,RIGHT:Z,LEN:(f,a)=>{let t=T(ev(a[0]));return E(t)?t:t.length},DATE:(f,a)=>{let y=tn(a[0]),m=tn(a[1]),d=tn(a[2]);for(let x of[y,m,d])if(E(x))return x;if(y<1900||y>9999)return U;let s=Math.round((Date.UTC(y,m-1,d)-K0)/864e5)+1;return s>60&&s<2958466?s:U},YEAR:O,MONTH:O,DAY:O,VLOOKUP:(f,a)=>{let v=ev(a[0]);if(E(v))return v;if(v==null)return W;let H=rc2(a[1]);if(!H)return V;let col=tn(a[2]);if(E(col))return col;let ap=a.length>3?B(ev(a[3])):true;if(E(ap))return ap;if(col<1)return V;if(col>H[2])return R;let p=lk(v,H[0].filter((_,i)=>i%H[2]==0).map(cv),ap?1:0);return p<0?W:cv(H[0][p*H[2]+col-1])},INDEX:(f,a)=>{let H=rc2(a[0]);if(!H)return V;let row,col,x;if(a.length==2){x=tn(a[1]);if(E(x))return x;row=H[1]==1&&H[2]>1?1:x;col=row==1?x:1}else{row=tn(a[1]);if(E(row))return row;col=tn(a[2]);if(E(col))return col}return row<1||col<1?V:row>H[1]||col>H[2]?R:cv(H[0][(row-1)*H[2]+col-1])},MATCH:(f,a)=>{let v=ev(a[0]);if(E(v))return v;if(v==null)return W;let H=rc2(a[1]);if(!H)return V;let t=a.length>2?tn(a[2]):1;if(E(t))return t;t=t>0?1:t<0?-1:0;if(H[1]>1&&H[2]>1)return W;let p=lk(v,H[0].map(cv),t);return p<0?W:p+1}};
function fn(f,a){if(!F[f])return G;let n={IF:2,VLOOKUP:3,INDEX:2,MATCH:2,DATE:3}[f]||1,x={IF:3,VLOOKUP:4,INDEX:3,MATCH:3,LEFT:2,RIGHT:2,LEN:1,DATE:3,YEAR:1,MONTH:1,DAY:1}[f]||1/0;if(a.length<n||a.length>x)return V;return F[f](f,a)}
const ev=n=>{switch(n[0]){
case'n':case's':case'b':case'e':return n[1];
case'r':return cv(n[1]);
case'R':return V;
case'p':case'u':{let v=N(ev(n[1]));if(E(v))return v;return n[0]=='p'?v/100:-v}
case'o':{let l=ev(n[2]),r=ev(n[3]);if(E(l))return l;if(E(r))return r;let o=n[1];if(o=='&')return T(l)+T(r);if(o[0]=='<'||o[0]=='>'||o=='='){let c=cmp(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<1:c>-1}let x=N(l),y=N(r);if(E(x))return x;if(E(y))return y;if(o=='/'&&y==0)return D;if(o=='^'&&x==0)return y==0?U:y<0?D:0;let z={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':Math.pow(x,y)}[o];return isFinite(z)?z:U}
case'c':return fn(n[1],n[2]);
}}
function refs(n,o){if(!n)return;if(n[0]=='r')o.push(n[1]);else if(n[0]=='R')o.push(...n[1]);else n.forEach(x=>Array.isArray(x)&&refs(x,o))}
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(let i=1;i<=10;i++){let id='i'+('00'+i).slice(-3);try{let txt=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8');C={};for(let ln of txt.split('\n')){let q=ln.split('\t');if(q.length>1){let rf=q[0],ct=q[1];if(ct[0]=='='){A=tk(ct.slice(1));J=0;C[rf]={f:ex(1)}}else C[rf]={v:ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)}}}let ED={};for(let k in C)if(C[k].f){let r=[];refs(C[k].f,r);ED[k]=r.filter(x=>C[x]&&C[x].f)}CY={};for(let k in ED){let s={[k]:1},t=[k];while(t.length){let u=t.pop();for(let w of ED[u])if(w==k){CY[k]=1;t=[];break}else if(!s[w]){s[w]=1;t.push(w)}}}let out=[];for(let k in C)if(C[k].f){let v=cv(k);out.push(k+'\t'+(v==null?'0':typeof v=='number'?v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v[0]))}fs.mkdirSync(OUT+'/'+id,{recursive:true});fs.writeFileSync(OUT+'/'+id+'/values.txt',out.join('\n')+(out[0]?'\n':''))}catch(e){}}
