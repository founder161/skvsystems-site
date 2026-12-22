for(const d of document.querySelectorAll('.demo')){const v=JSON.parse(d.querySelector('script').textContent),u=d.querySelector('ul'),s=d.querySelector('.say'),b=[...d.querySelectorAll('.pick button')];
const go=i=>{u.replaceChildren(...v[i].rows.map(([n,t,k])=>{const l=document.createElement('li');l.className=k||'';const a=document.createElement('i'),c=document.createElement('b'),e=document.createElement('em');c.textContent=n;e.textContent=t;l.append(a,c,e);return l}));s.textContent=v[i].say;b.forEach((x,n)=>x.setAttribute('aria-pressed',n==i))};
b.forEach((x,i)=>x.onclick=()=>go(i));go(0)}
