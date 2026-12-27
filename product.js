// 中文寫在 HTML 裡，英文寫在同一個元素的 data-en；語言用網址 ?lang=en 帶到另一個產品頁。
const root=document.documentElement,btn=document.querySelector('.lang');
const nodes=[];
document.querySelectorAll('[data-en]').forEach(e=>nodes.push([e,'textContent',e.textContent,e.dataset.en]));
document.querySelectorAll('[data-en-alt]').forEach(e=>nodes.push([e,'alt',e.alt,e.dataset.enAlt]));
document.querySelectorAll('[data-en-label]').forEach(e=>nodes.push([e,'ariaLabel',e.ariaLabel,e.dataset.enLabel]));
const links=[...document.querySelectorAll('[data-keep-lang]')].map(a=>[a,a.getAttribute('href')]);
function setLang(en){
 nodes.forEach(([e,p,zh,enText])=>e[p]=en?enText:zh);
 links.forEach(([a,h])=>a.setAttribute('href',en?h+'?lang=en':h));
 root.lang=en?'en':'zh-Hant-HK';
 btn.textContent=en?'中文':'English';btn.lang=en?'zh-Hant-HK':'en';
}
btn.addEventListener('click',()=>{
 const en=root.lang!=='en';setLang(en);
 history.replaceState(null,'',location.pathname+(en?'?lang=en':'')+location.hash);
});
if(new URLSearchParams(location.search).get('lang')==='en')setLang(true);
