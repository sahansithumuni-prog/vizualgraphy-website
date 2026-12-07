import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
const root=new URL('./',import.meta.url);const path=s=>new URL(s,root);
const read=async name=>JSON.parse(await readFile(path('content/'+name+'.json'),'utf8'));
const projects=await read('projects');
if(!Array.isArray(projects))throw Error('projects.json must be an array');
for(const p of projects){if(!p||typeof p.title!=='string'||!p.title.trim())throw Error('Every project needs a title');}
const keys=['navigation','hero','marquee','work','services','process','about','contact','footer','theme','interface'];
const cms=Object.fromEntries(await Promise.all(keys.map(async k=>[k,await read(k)])));
const escapeHtml=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jsonSafe=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const media=v=>{if(typeof v!=='string'||!v.trim())return '';const x=v.trim();if(/^\/?media\/uploads\//.test(x)&&!x.split('/').some(p=>p==='..'||p==='.')&&!/[\\\u0000-\u001f]/.test(x))return './'+x.replace(/^\//,'');try{const u=new URL(x);return u.protocol==='https:'?u.href:''}catch{return ''}};
const link=v=>{if(typeof v!=='string')return '#';if(/^#[\w-]+$/.test(v))return v;try{const u=new URL(v);return ['https:','mailto:'].includes(u.protocol)?u.href:'#'}catch{return '#'}};
const template=await readFile(path('site/index.html'),'utf8');
const output=template.replace(/__CMS_(?:(COLOR|IMAGE|MAIL)_)?([a-z]+)\.([a-z0-9_]+)__/g,(_,kind,sec,key)=>{
 const v=cms[sec]?.[key];
 if(kind==='COLOR'){if(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v))throw Error('Invalid HEX color: '+sec+'.'+key);return v;}
 if(kind==='IMAGE')return escapeHtml(media(cms[sec]?.[key+'_upload'])||media(cms[sec]?.[key+'_url']));
 if(kind==='MAIL')return escapeHtml('mailto:'+String(v??'').replace(/[\r\n]/g,''));
 return escapeHtml(key.endsWith('_link')?link(v):v);
}).replace('__PROJECT_DATA__',()=>jsonSafe(projects.filter(p=>p.published===true))).replace('__CMS_DATA__',()=>jsonSafe(cms));
await rm(path('dist/'),{recursive:true,force:true});await mkdir(path('dist/'),{recursive:true});
await writeFile(path('dist/index.html'),output);
await cp(path('media/'),path('dist/media/'),{recursive:true});
console.log('Built '+projects.filter(p=>p.published===true).length+' published projects and '+keys.length+' CMS sections into dist/');
