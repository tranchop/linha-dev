/* Linha Dev — código injetado na prévia (iframe sandbox) */
const BRIDGE = String.raw`(function(){
var P=function(m){m.__ld=1;try{parent.postMessage(m,'*')}catch(e){}};
var fmt=function(a){return Array.prototype.map.call(a,function(x){if(typeof x==='string')return x;if(x instanceof Error)return x.name+': '+x.message;try{return JSON.stringify(x)}catch(e){return String(x)}}).join(' ')};
['log','info','warn','error'].forEach(function(k){var o=console[k];console[k]=function(){P({t:'log',k:k,m:fmt(arguments)});try{o.apply(console,arguments)}catch(e){}}});
addEventListener('error',function(e){P({t:'log',k:'error',m:(e.message||'Erro')+(e.lineno?' (linha '+e.lineno+')':'')})});
addEventListener('unhandledrejection',function(e){var r=e.reason;P({t:'log',k:'error',m:'Promise rejeitada: '+(r&&r.message||r)})});
window.alert=function(m){P({t:'log',k:'warn',m:'alert(): '+m})};window.confirm=function(){P({t:'log',k:'warn',m:'confirm() não funciona na prévia: considerei "OK".'});return true};window.prompt=function(){return null};
var mem={};var LS={getItem:function(k){return Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null},setItem:function(k,v){mem[k]=String(v)},removeItem:function(k){delete mem[k]},clear:function(){for(var k in mem)delete mem[k]},key:function(i){return Object.keys(mem)[i]||null}};
Object.defineProperty(LS,'length',{get:function(){return Object.keys(mem).length}});
try{Object.defineProperty(window,'localStorage',{value:LS,configurable:true})}catch(e){}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(a&&a.getAttribute('href').charAt(0)!=='#'){e.preventDefault();P({t:'log',k:'info',m:'Link clicado (não abre na prévia): '+a.getAttribute('href')})}},true);
document.addEventListener('submit',function(e){window.__userPrevented=e.defaultPrevented;if(!e.defaultPrevented){e.preventDefault();P({t:'log',k:'warn',m:'Esse submit recarregaria a página. Use event.preventDefault().'})}});
window.sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
window.__runTests=function(f){var r=[];var ok=function(c,m){r.push([!!c,String(m)])};
 var go=function(){setTimeout(function(){Promise.resolve().then(function(){return f(ok)}).catch(function(e){r.push([false,'Erro ao testar: '+(e&&e.message||e)])}).then(function(){P({t:'tests',r:r})})},30)};
 if(document.readyState==='complete')go();else addEventListener('load',go)};
P({t:'ready'});
})();`;

const MOCKS = {
api: String.raw`(function(){window.__calls=[];
var ALL=[{key:'/works/OL1W',title:'Dom Casmurro',author_name:['Machado de Assis'],first_publish_year:1899,cover_i:8231856},
{key:'/works/OL2W',title:'Memórias Póstumas de Brás Cubas',author_name:['Machado de Assis'],first_publish_year:1881,cover_i:null},
{key:'/works/OL3W',title:'Vidas Secas',author_name:['Graciliano Ramos'],first_publish_year:1938},
{key:'/works/OL4W',title:'Livro Sem Autor'}];
window.fetch=function(url){window.__calls.push(String(url));return new Promise(function(res,rej){setTimeout(function(){
 var u;try{u=new URL(String(url))}catch(e){return rej(new TypeError('URL inválida: '+url))}
 if(u.hostname!=='openlibrary.org')return rej(new TypeError('Failed to fetch (na prévia só a Open Library simulada responde)'));
 var q=(u.searchParams.get('q')||'').toLowerCase();
 if(q==='offline')return rej(new TypeError('Failed to fetch'));
 if(q==='falha')return res({ok:false,status:500,statusText:'Internal Server Error',json:function(){return Promise.resolve({error:'erro'})}});
 var docs=ALL.filter(function(d){return (d.title+' '+(d.author_name||[]).join(' ')).toLowerCase().indexOf(q)>=0});
 res({ok:true,status:200,statusText:'OK',json:function(){return Promise.resolve(JSON.parse(JSON.stringify({numFound:docs.length,docs:docs})))}})},150)})};})();`,
sb: String.raw`(function(){var AUTH=window.__SB_MODE==='auth';var n=0;var ts=function(i){return new Date(Date.UTC(2026,11,1,12,0,i)).toISOString()};
var rows=AUTH?[
{id:'k1',titulo:'Dom Casmurro',autor:'Machado de Assis',lido:true,nota:5,created_at:ts(1),user_id:'u-ana'},
{id:'k2',titulo:'Vidas Secas',autor:'Graciliano Ramos',lido:false,nota:null,created_at:ts(2),user_id:'u-ana'},
{id:'k3',titulo:'O Cortiço',autor:'Aluísio Azevedo',lido:true,nota:4,created_at:ts(3),user_id:'u-beto'},
{id:'k4',titulo:'Capitães da Areia',autor:'Jorge Amado',lido:false,nota:null,created_at:ts(4),user_id:'u-beto'}]:[
{id:'l1',titulo:'Dom Casmurro',autor:'Machado de Assis',ano:1899,lido:false,nota:null,created_at:ts(1)},
{id:'l2',titulo:'Vidas Secas',autor:'Graciliano Ramos',ano:1938,lido:false,nota:null,created_at:ts(2)},
{id:'l3',titulo:'O Cortiço',autor:'Aluísio Azevedo',ano:1890,lido:true,nota:4,created_at:ts(3)}];
var USERS={'ana@teste.com':{id:'u-ana',senha:'123456'},'beto@teste.com':{id:'u-beto',senha:'abcdef'}};var user=null;var fail={};
window.__sbLog=[];window.__sbRows=function(){return JSON.parse(JSON.stringify(rows))};window.__sbFail=function(op){fail[op]=1};
var vis=function(r){return !AUTH||(user&&r.user_id===user.id)};var wait=function(){return new Promise(function(r){setTimeout(r,40)})};var cp=function(o){return JSON.parse(JSON.stringify(o))};
var E=function(m){return {data:null,error:{message:m}}};
function Q(t){this.t=t;this.op='select';this.f=[];this.o=null;this.v=null;this.sel=false;this.one=false}
Q.prototype.select=function(){this.sel=true;return this};
Q.prototype.insert=function(v){this.op='insert';this.v=Array.isArray(v)?v:[v];return this};
Q.prototype.update=function(v){this.op='update';this.v=v||{};return this};
Q.prototype['delete']=function(){this.op='delete';return this};
Q.prototype.eq=function(c,v){this.f.push([c,v]);return this};
Q.prototype.order=function(c,o){this.o=[c,!(o&&o.ascending===false)];return this};
Q.prototype.single=function(){this.one=true;return this};
Q.prototype.then=function(a,b){var s=this;return wait().then(function(){return s.run()}).then(a,b)};
Q.prototype.run=function(){var s=this;window.__sbLog.push({t:s.t,op:s.op,f:s.f.slice(),sel:s.sel});
 if(s.t!=='livros')return E('relation "public.'+s.t+'" does not exist');
 if(fail[s.op]){delete fail[s.op];return E('Erro simulado do banco ('+s.op+')')}
 var m=function(r){return vis(r)&&s.f.every(function(f){return r[f[0]]===f[1]})};
 var out=function(d){d=cp(d);if(s.one)return d.length===1?{data:d[0],error:null}:E('JSON object requested, multiple (or no) rows returned');return {data:d,error:null}};
 if(s.op==='select'){var d=rows.filter(m);if(s.o){var c=s.o[0],asc=s.o[1];d.sort(function(x,y){return (x[c]>y[c]?1:x[c]<y[c]?-1:0)*(asc?1:-1)})}return out(d)}
 if(s.op==='insert'){if(AUTH&&!user)return E('new row violates row-level security policy for table "livros"');var made=[];
  for(var i=0;i<s.v.length;i++){var v=s.v[i]||{};if(!String(v.titulo||'').trim())return E('null value in column "titulo" violates not-null constraint');
   if(v.nota!=null&&(v.nota<1||v.nota>5))return E('new row violates check constraint "livros_nota_check"');
   var r=Object.assign({id:'n'+(++n),created_at:new Date().toISOString(),lido:false,nota:null,ano:null,autor:null},v);if(AUTH)r.user_id=user.id;rows.push(r);made.push(r)}
  return s.sel?out(made):{data:null,error:null}}
 if(!s.f.length)return E(s.op.toUpperCase()+' requires a WHERE clause');
 if(s.op==='update'){if(s.v.nota!=null&&(s.v.nota<1||s.v.nota>5))return E('new row violates check constraint "livros_nota_check"');var ch=rows.filter(m);ch.forEach(function(r){var id=r.id;Object.assign(r,s.v);r.id=id});return s.sel?out(ch):{data:null,error:null}}
 var del=rows.filter(m);rows=rows.filter(function(r){return !m(r)});return s.sel?out(del):{data:null,error:null}};
var auth={signInWithPassword:function(o){o=o||{};return wait().then(function(){var u=USERS[o.email];if(!u||u.senha!==o.password)return {data:{user:null,session:null},error:{message:'Invalid login credentials'}};user={id:u.id,email:o.email};return {data:{user:cp(user),session:{access_token:'simulado'}},error:null}})},
 signUp:function(o){o=o||{};return wait().then(function(){if(!o.email||!o.password||o.password.length<6)return {data:{user:null},error:{message:'Password should be at least 6 characters'}};USERS[o.email]={id:'u-'+(++n),senha:o.password};return {data:{user:{id:USERS[o.email].id,email:o.email}},error:null}})},
 signOut:function(){return wait().then(function(){user=null;return {error:null}})},
 getUser:function(){return Promise.resolve({data:{user:user?cp(user):null},error:null})}};
window.supabase={createClient:function(url,key){if(!url||!key)console.warn('createClient precisa da URL e da chave');return {from:function(t){return new Q(t)},auth:auth}}};})();`
};

function buildDoc(ex, code, withTests) {
  const noEnd = (s, tag) => String(s || '').replace(new RegExp('</' + tag, 'gi'), '<\\/' + tag);
  const js = code.js || '';
  const src = JSON.stringify(js).replace(/</g, '\\u003c');
  let mock = '';
  if (ex.mock === 'api') mock = MOCKS.api;
  if (ex.mock === 'sb' || ex.mock === 'sb-auth') mock = (ex.mock === 'sb-auth' ? 'window.__SB_MODE="auth";' : '') + MOCKS.sb;
  const names = [...new Set([...String(ex.test || '').matchAll(/fn\('([\w$]+)'\)/g)].map(m => m[1]))];
  const tests = withTests && ex.test
    ? '<script>__runTests(async function(ok){const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cs=(e,p)=>e?getComputedStyle(e).getPropertyValue(p):"",fn=n=>{try{return __g[n]?__g[n]():undefined}catch(e){return undefined}};\n' + noEnd(ex.test, 'script') + '\n})<\/script>'
    : '';
  return '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<script>' + BRIDGE + 'window.__src=' + src + ';' + mock + '<\/script>'
    + '<style>' + noEnd(code.css, 'style') + '</style></head><body>' + (code.html || '')
    + '<script>' + noEnd(js, 'script') + '\n<\/script>'
    + (tests ? '<script>window.__g={};' + names.map(n => 'try{__g[' + JSON.stringify(n) + ']=function(){return ' + n + '}}catch(e){}').join('') + '<\/script>' : '')
    + tests + '</body></html>';
}
