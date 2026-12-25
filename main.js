const WA='256774790972';
const menu=document.getElementById('menuBtn');
const links=document.getElementById('mainLinks');
if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}
const year=document.getElementById('year');
if(year)year.textContent=new Date().getFullYear();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]);
const products=[
{name:'Day-old chicks',cat:'Chicks',price:'Ask for price',stock:'Enquire'},
{name:'Broiler chickens',cat:'Poultry',price:'Ask for price',stock:'Enquire'},
{name:'Poultry eggs',cat:'Poultry',price:'Ask for price',stock:'Enquire'},
{name:'Livestock',cat:'Livestock',price:'Ask for price',stock:'Enquire'},
{name:'Maize grain',cat:'Feeds',price:'Ask for price',stock:'Enquire'},
{name:'Animal feed ingredients',cat:'Feeds',price:'Ask for price',stock:'Enquire'}
];
function renderListings(){
 const grid=document.getElementById('listings');
 if(!grid)return;
 const q=(document.getElementById('search')?.value||'').toLowerCase();
 const cat=document.getElementById('filter')?.value||'All';
 const matches=products.filter(p=>(cat==='All'||p.cat===cat)&&(p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q)));
 grid.innerHTML=matches.map(p=>`<article class="listing"><div class="listingTop"><span class="pill">${esc(p.cat)}</span><span class="pill">${esc(p.stock)}</span></div><h3>${esc(p.name)}</h3><p>Contact RUSHA to confirm current availability and order details.</p><div class="price">${esc(p.price)}</div><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Hello RUSHA FARM SUPPLIES, I am interested in '+p.name+'. Please share availability and price.')}">Enquire on WhatsApp</a></article>`).join('')||'<p>No matching listings. Please try another search.</p>';
}
document.getElementById('search')?.addEventListener('input',renderListings);
document.getElementById('filter')?.addEventListener('change',renderListings);
renderListings();
