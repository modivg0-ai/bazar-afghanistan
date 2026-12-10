const categories=[["📱","موبایل"],["🚗","موتر و خودرو"],["🏠","خانه و ملک"],["👕","لباس"],["🛋️","لوازم خانه"],["🧰","خدمات"]];
const samples=[
 {title:"گوشی سامسونگ تمیز و سالم",category:"موبایل",price:"۱۵۰ دلار",location:"کابل، افغانستان",icon:"📱",contact:"تماس با فروشنده"},
 {title:"موتر تویوتا کرولا",category:"موتر و خودرو",price:"قیمت توافقی",location:"هرات، افغانستان",icon:"🚗",contact:"تماس با فروشنده"},
 {title:"آپارتمان دو اتاقه",category:"خانه و ملک",price:"ماهی ۲۵۰ دلار",location:"مزار شریف، افغانستان",icon:"🏠",contact:"تماس با فروشنده"},
 {title:"لباس سنتی نو",category:"لباس",price:"۳۰ دلار",location:"کابل، افغانستان",icon:"👕",contact:"تماس با فروشنده"},
 {title:"مبل راحتی پنج‌نفره",category:"لوازم خانه",price:"۱۲۰ دلار",location:"قندهار، افغانستان",icon:"🛋️",contact:"تماس با فروشنده"},
 {title:"خدمات طراحی و ترجمه",category:"خدمات",price:"توافقی",location:"آنلاین",icon:"🧰",contact:"تماس با ارائه‌دهنده"}
];
let selected="همه";
const $=s=>document.querySelector(s);
const userAds=()=>{try{return JSON.parse(localStorage.getItem("bazarAds")||"[]")}catch{return []}};
function renderCategories(){ $("#categories").innerHTML=categories.map(([icon,name])=>'<button class="category '+(selected===name?'selected':'')+'" data-category="'+name+'"><span class="emoji">'+icon+'</span>'+name+'</button>').join("");}
function renderListings(){const q=$("#searchInput").value.trim().toLocaleLowerCase();const all=[...userAds(),...samples];const visible=all.filter(a=>(selected==="همه"||a.category===selected)&&[a.title,a.category,a.location].join(" ").toLocaleLowerCase().includes(q));$("#listingGrid").innerHTML=visible.map(a=>'<article class="listing"><div class="listing-visual">'+(a.icon||"📦")+'<span>'+a.category+'</span></div><div class="listing-body"><h3>'+escapeHtml(a.title)+'</h3><div class="price">'+escapeHtml(a.price)+'</div><div class="location">📍 '+escapeHtml(a.location)+'</div>'+(a.contactInfo?'<a class="contact" href="tel:'+encodeURIComponent(a.contactInfo)+'">تماس با آگهی‌دهنده ←</a>':'<span class="contact">نمونه نمایشی</span>')+'</div></article>').join("");$("#emptyState").classList.toggle("hidden",visible.length>0);}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function chooseCategory(name){selected=name;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===name));renderCategories();renderListings();}
function openDialog(){$("#postDialog").showModal();}
$("#categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)chooseCategory(b.dataset.category)});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>chooseCategory(b.dataset.filter)));
$("#searchInput").addEventListener("input",renderListings);
$("#openPost").addEventListener("click",openDialog);$("#heroPost").addEventListener("click",openDialog);$("#closePost").addEventListener("click",()=>$("#postDialog").close());
$("#showAll").addEventListener("click",()=>chooseCategory("همه"));
$("#postForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const ad={title:f.get("title"),category:f.get("category"),price:f.get("price"),location:f.get("location"),contactInfo:f.get("contact"),icon:(categories.find(c=>c[1]===f.get("category"))||["📦"])[0]};const saved=userAds();saved.unshift(ad);localStorage.setItem("bazarAds",JSON.stringify(saved));e.currentTarget.reset();$("#postDialog").close();chooseCategory("همه");$("#searchInput").value="";renderListings();alert("آگهی در همین دستگاه ذخیره شد. برای نمایش عمومی باید نسخه بعدی را به پایگاه داده وصل کنیم.");});
renderCategories();renderListings();