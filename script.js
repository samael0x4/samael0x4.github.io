document.documentElement.classList.add('js');
const b=document.getElementById('menu'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.addEventListener('click',()=>set(!n.classList.contains('open')));
n.addEventListener('click',e=>{if(e.target.tagName==='A')set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
