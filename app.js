const categories=[
 ["🏠","املاک","#a77d5d"],["🚙","وسایل نقلیه","#4c8d78"],["📱","کالای دیجیتال","#a56e78"],["🪑","خانه و آشپزخانه","#9b718c"],["🧰","خدمات","#4f8881"],["⌚","وسایل شخصی","#9a8d58"],["🎲","سرگرمی و فراغت","#80609b"],["👥","اجتماعی","#538b86"],["🛠️","تجهیزات و صنعتی","#9a8256"],["💼","استخدام و کاریابی","#775a91"]
];
const samples=[
 {id:"s1",title:"گوشی سامسونگ تمیز و سالم، حافظه ۱۲۸ گیگ",category:"کالای دیجیتال",price:"۱۵۰ دلار",location:"کابل، افغانستان",icon:"📱",time:"امروز"},
 {id:"s2",title:"تویوتا کرولا، بسیار تمیز و کم‌مصرف",category:"وسایل نقلیه",price:"قیمت توافقی",location:"هرات، افغانستان",icon:"🚙",time:"امروز"},
 {id:"s3",title:"آپارتمان دو اتاقه در موقعیت مناسب",category:"املاک",price:"ماهی ۲۵۰ دلار",location:"مزار شریف، افغانستان",icon:"🏠",time:"دیروز"},
 {id:"s4",title:"مبل راحتی پنج‌نفره، سالم و مرتب",category:"خانه و آشپزخانه",price:"۱۲۰ دلار",location:"قندهار، افغانستان",icon:"🛋️",time:"دیروز"},
 {id:"s5",title:"ساعت مچی نو با جعبه",category:"وسایل شخصی",price:"۴۰ دلار",location:"کابل، افغانستان",icon:"⌚",time:"۲ روز پیش"},
 {id:"s6",title:"خدمات طراحی، تایپ و ترجمه",category:"خدمات",price:"توافقی",location:"آنلاین",icon:"🧰",time:"۲ روز پیش"}
];
let selected="همه",saved=new Set(JSON.parse(localStorage.getItem("bazarSaved")||"[]")),activeTab="home",currentUser=null,authMode="login";
const $=s=>document.querySelector(s);
const userAds=()=>{try{return JSON.parse(localStorage.getItem("bazarAds")||"[]")}catch{return []}};
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderCategories(){$("#categories").innerHTML=categories.map(([icon,name,color])=>'<button class="category '+(selected===name?'selected':'')+'" data-category="'+name+'"><span class="category-icon" style="--tile:'+color+'"><span>'+icon+'</span></span><span>'+name+'</span></button>').join("");}
function renderListings(){const q=$("#searchInput").value.trim().toLocaleLowerCase();let all=[...userAds(),...samples];if(activeTab==="saved")all=all.filter(a=>saved.has(a.id));const visible=all.filter(a=>(selected==="همه"||a.category===selected)&&[a.title,a.category,a.location].join(" ").toLocaleLowerCase().includes(q));$("#listingGrid").innerHTML=visible.map(a=>'<article class="listing"><div class="listing-visual"><span class="visual-emoji">'+(a.icon||"📦")+'</span><span class="tag">'+escapeHtml(a.category)+'</span></div><div class="listing-body"><h3>'+escapeHtml(a.title)+'</h3><div class="price">'+escapeHtml(a.price)+'</div><div class="meta">'+escapeHtml(a.time||"تازه ثبت‌شده")+'</div><div class="listing-bottom"><span class="seller-location">⌖ '+escapeHtml(a.location)+'</span><button class="save-button '+(saved.has(a.id)?'saved':'')+'" data-save="'+a.id+'">'+(saved.has(a.id)?"♥ ذخیره شد":"♡ ذخیره")+'</button></div></div></article>').join("");$("#emptyState").classList.toggle("hidden",visible.length>0);$("#listingHeading").textContent=activeTab==="saved"?"آگهی‌های نشان‌شده":selected==="همه"?"آگهی‌های بازار":selected;}
function chooseCategory(name){selected=name;activeTab="home";document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.tab==="home"));document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===name));renderCategories();renderListings();}
function openDialog(){$("#postDialog").showModal();}
$("#categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)chooseCategory(b.dataset.category)});
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)chooseCategory(b.dataset.filter)});
$("#searchInput").addEventListener("input",()=>{$("#clearSearch").style.display=$("#searchInput").value?"block":"none";renderListings()});
$("#clearSearch").addEventListener("click",()=>{$("#searchInput").value="";$("#clearSearch").style.display="none";renderListings()});
["#headerPost","#navPost"].forEach(s=>$(s).addEventListener("click",openDialog));
$("#closePost").addEventListener("click",()=>$("#postDialog").close());
$("#locationButton").addEventListener("click",()=>{const value=prompt("نام شهر یا کشور را بنویسید:",$("#locationName").textContent);if(value&&value.trim()){$("#locationName").textContent=value.trim();$("#searchInput").value=value.trim();renderListings();}});
$("#sortButton").addEventListener("click",()=>alert("آگهی‌ها فعلاً بر اساس زمان نمونه نمایش داده می‌شوند."));
$("#listingGrid").addEventListener("click",e=>{const b=e.target.closest("[data-save]");if(!b)return;const id=b.dataset.save;if(saved.has(id))saved.delete(id);else saved.add(id);localStorage.setItem("bazarSaved",JSON.stringify([...saved]));renderListings();});
document.querySelectorAll(".nav-item[data-tab]").forEach(b=>b.addEventListener("click",()=>{const tab=b.dataset.tab;if(tab==="profile"){openAuth();return;}if(tab==="messages"){alert("بخش گفت‌وگو در مرحله بعد فعال می‌شود.");return;}activeTab=tab;selected="همه";document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x===b));renderCategories();renderListings();}));
$("#postForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const cat=f.get("category");const ad={id:"u"+Date.now(),title:f.get("title"),category:cat,price:f.get("price"),location:f.get("location"),contactInfo:f.get("contact"),description:f.get("description"),icon:(categories.find(c=>c[1]===cat)||["📦"])[0],time:"همین حالا"};const list=userAds();list.unshift(ad);localStorage.setItem("bazarAds",JSON.stringify(list));e.currentTarget.reset();$("#postDialog").close();activeTab="home";chooseCategory("همه");$("#searchInput").value="";renderListings();alert("آگهی در همین دستگاه ذخیره شد؛ برای نمایش عمومی باید ورود کاربران و پایگاه داده فعال شود.");});
renderCategories();renderListings();
function openAuth(){
  if(currentUser){
    if(confirm("آیا می‌خواهید از حساب خود خارج شوید؟")) {
      window.BazarAppwrite.account.deleteSession({sessionId:"current"})
        .then(()=>{currentUser=null;updateProfileLabel();alert("از حساب خارج شدید.");})
        .catch(err=>alert("خطا در خروج: "+err.message));
    }
    return;
  }
  authMode="login"; updateAuthMode(); $("#authDialog").showModal();
}
function updateAuthMode(){
  $("#authTitle").textContent=authMode==="login"?"ورود به بازار":"ساخت حساب جدید";
  $("#nameField").classList.toggle("hidden",authMode==="login");
  $("#authSubmit").textContent=authMode==="login"?"ورود":"ثبت‌نام";
  $("#authSwitch").textContent=authMode==="login"?"حساب ندارید؟ ثبت‌نام کنید":"قبلاً حساب ساخته‌اید؟ ورود";
  $("#authMessage").textContent="رمز عبور فقط برای ورود امن به Appwrite استفاده می‌شود.";
}
function updateProfileLabel(){
  const label=document.querySelector('.nav-item[data-tab="profile"] small');
  if(label) label.textContent=currentUser?"حساب من":"ورود / ثبت‌نام";
}
async function loadCurrentUser(){
  try { currentUser=await window.BazarAppwrite.account.get(); }
  catch { currentUser=null; }
  updateProfileLabel();
}
$("#closeAuth").addEventListener("click",()=>$("#authDialog").close());
$("#authSwitch").addEventListener("click",()=>{authMode=authMode==="login"?"signup":"login";updateAuthMode();});
$("#authForm").addEventListener("submit",async event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const email=String(form.get("email")).trim();
  const password=String(form.get("password"));
  const message=$("#authMessage");
  $("#authSubmit").disabled=true;
  message.textContent="در حال اتصال...";
  try {
    if(authMode==="signup"){
      await window.BazarAppwrite.account.create({
        userId:window.BazarAppwrite.ID.unique(),
        email,
        password,
        name:String(form.get("name")||"").trim()
      });
    }
    await window.BazarAppwrite.account.createEmailPasswordSession({email,password});
    await loadCurrentUser();
    $("#authDialog").close();
    event.currentTarget.reset();
    alert("ورود با موفقیت انجام شد.");
  } catch(error) {
    message.textContent="خطا: "+(error.message||"ارتباط برقرار نشد");
  } finally {
    $("#authSubmit").disabled=false;
  }
});
loadCurrentUser();
