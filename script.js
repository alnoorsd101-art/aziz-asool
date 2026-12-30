const products = [
  {id:9,name:"ماكينة حلاقة شعر Geemy GM-6005",category:"العناية الشخصية",price:null,image:"https://static.wixstatic.com/media/175bb5_daba185157654deba48c7708bd58cb4b~mv2.webp/v1/fill/w_650%2Ch_651%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/175bb5_daba185157654deba48c7708bd58cb4b~mv2.webp",tag:"وصل حديثاً"},
  {id:1,name:"سماعة لاسلكية",category:"الإلكترونيات",price:28500,image:"https://images.unsplash.com/photo-1755719401938-35c1b24f6d15?auto=format&fit=crop&w=1200&q=85",tag:"الأكثر طلباً"},
  {id:2,name:"ساعة بتصميم أنيق",category:"الإكسسوارات",price:42000,image:"https://images.unsplash.com/photo-1749831754129-3a84b9fdeb87?auto=format&fit=crop&w=1200&q=85",tag:"اختيار مميز"},
  {id:3,name:"حقيبة يومية",category:"الأزياء",price:36000,image:"https://images.unsplash.com/photo-1587538520909-fba59dd33825?auto=format&fit=crop&w=1200&q=85",tag:"جديد"},
  {id:4,name:"مصباح طاولة",category:"المنزل",price:19500,image:"https://images.unsplash.com/photo-1769255119650-f658d3dbc397?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:5,name:"نظارة شمسية",category:"الإكسسوارات",price:22000,image:"https://images.unsplash.com/photo-1749831754129-3a84b9fdeb87?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:6,name:"حذاء رياضي",category:"الأزياء",price:55000,image:"https://images.unsplash.com/photo-1700178310305-0e05d7930f9f?auto=format&fit=crop&w=1200&q=85",tag:"مميز"},
  {id:7,name:"كاميرا صغيرة",category:"الإلكترونيات",price:78000,image:"https://images.unsplash.com/photo-1755719401938-35c1b24f6d15?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:8,name:"مزهرية ديكور",category:"المنزل",price:16500,image:"https://images.unsplash.com/photo-1633000116322-d7f5cb7d3ebb?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:10,name:"سماعات رأس لاسلكية",category:"الإلكترونيات",price:null,image:"https://images.unsplash.com/photo-1755719401938-35c1b24f6d15?auto=format&fit=crop&w=1200&q=85",tag:"إضافة جديدة"},
  {id:11,name:"حقيبة كتف كلاسيكية",category:"الأزياء",price:null,image:"https://images.unsplash.com/photo-1587538520909-fba59dd33825?auto=format&fit=crop&w=1200&q=85",tag:"إضافة جديدة"},
  {id:12,name:"حذاء يومي مريح",category:"الأزياء",price:null,image:"https://images.unsplash.com/photo-1700178310305-0e05d7930f9f?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:13,name:"مصباح ديكور عصري",category:"المنزل",price:null,image:"https://images.unsplash.com/photo-1769255119650-f658d3dbc397?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:14,name:"ساعة يد كلاسيكية",category:"الإكسسوارات",price:null,image:"https://images.unsplash.com/photo-1749831754129-3a84b9fdeb87?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:15,name:"نظارة شمسية أنيقة",category:"الإكسسوارات",price:null,image:"https://images.unsplash.com/photo-1749831754129-3a84b9fdeb87?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:16,name:"كاميرا للتصوير",category:"الإلكترونيات",price:null,image:"https://images.unsplash.com/photo-1755719401938-35c1b24f6d15?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:17,name:"ديكور منزلي",category:"المنزل",price:null,image:"https://images.unsplash.com/photo-1633000116322-d7f5cb7d3ebb?auto=format&fit=crop&w=1200&q=85",tag:""},
  {id:18,name:"حذاء رياضي رجالي H072-1",category:"الأحذية",price:null,image:"https://wazirsarwan.com/cdn/shop/files/H072-1-Slate-Green-Fur-Lined.png?v=1790507163&width=3840",tag:"نموذج توريد",supplierUrl:"https://wazirsarwan.com/products/30-pairs-carton-mens-wholesale-sneaker-h072-1",supplierCode:"H072-1",supplierPrice:"3.69 دولار تقريباً للزوج قبل الشحن، والحد الأدنى 30 زوجاً للون/التصميم"},
  {id:19,name:"حذاء رياضي رجالي A330-1",category:"الأحذية",price:null,image:"https://wazirsarwan.com/cdn/shop/files/A330-1-Black-Fur-Lined.jpg?v=1790507145&width=3840",tag:"نموذج توريد",supplierUrl:"https://wazirsarwan.com/products/30-pairs-carton-mens-wholesale-sneaker-a330-1",supplierCode:"A330-1",supplierPrice:"3.63 دولار تقريباً للزوج قبل الشحن، والحد الأدنى 30 زوجاً للون/التصميم"},
  {id:20,name:"حذاء رياضي رجالي E8120",category:"الأحذية",price:null,image:"https://wazirsarwan.com/cdn/shop/files/E8120-Beige.jpg?v=1790507128&width=3840",tag:"نموذج توريد",supplierUrl:"https://wazirsarwan.com/products/30-pairs-carton-mens-wholesale-sneaker-e8120",supplierCode:"E8120",supplierPrice:"3.50 دولار تقريباً للزوج قبل الشحن، والحد الأدنى 30 زوجاً للون/التصميم"}
];
const MAX_QUANTITY = 99;
function readStoredArray(key) {
  try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function persist(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
let cart = [];
const cartById = new Map();
readStoredArray("aziz-asool-cart").forEach(item => {
  const product = products.find(entry => entry.id === Number(item && item.id));
  if (!product) return;
  const qty = Math.min(MAX_QUANTITY, Math.max(1, Math.floor(Number(item.qty) || 1)));
  const current = cartById.get(product.id);
  cartById.set(product.id, { ...product, qty: Math.min(MAX_QUANTITY, qty + (current ? current.qty : 0)) });
});
cart = [...cartById.values()];
let activeFilter = "الكل";
let favorites = [...new Set(readStoredArray("aziz-asool-favorites").map(Number)
  .filter(id => products.some(product => product.id === id)))];
persist("aziz-asool-cart", cart);
persist("aziz-asool-favorites", favorites);
let sortMode = "default";
const grid = document.getElementById("productGrid");
const formatPrice = value => new Intl.NumberFormat("ar-SD").format(value) + " ج.س";
// Escape catalog and persisted text before inserting it into HTML templates.
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function renderProducts(){
  const term = document.getElementById("searchInput").value.trim().toLowerCase();
  let shown = products.filter(p => (activeFilter === "الكل" || (activeFilter === "المفضلة" ? favorites.includes(p.id) : p.category === activeFilter)) && (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
  if (sortMode === "price-asc") shown.sort((a,b)=>(a.price ?? Number.MAX_SAFE_INTEGER)-(b.price ?? Number.MAX_SAFE_INTEGER));
  if (sortMode === "price-desc") shown.sort((a,b)=>(b.price ?? -1)-(a.price ?? -1));
  if (sortMode === "name") shown.sort((a,b)=>a.name.localeCompare(b.name,"ar"));
  grid.innerHTML = shown.map(p => `<article class="product-card"><div class="product-image"><button class="favorite-button ${favorites.includes(p.id) ? "active" : ""}" data-favorite="${p.id}" aria-label="${favorites.includes(p.id) ? "إزالة من" : "إضافة إلى"} المفضلة" aria-pressed="${favorites.includes(p.id)}">♥</button><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" width="700" height="700" loading="lazy" decoding="async" fetchpriority="low">${p.tag ? `<span class="product-tag">${escapeHTML(p.tag)}</span>` : ""}</div><div class="product-info"><span class="product-category">${escapeHTML(p.category)}</span><h3>${escapeHTML(p.name)}</h3><div class="product-bottom"><span class="price">${p.price == null ? "السعر عند الطلب" : formatPrice(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="أضف ${escapeHTML(p.name)} إلى السلة">+</button></div></div></article>`).join("");
  document.getElementById("emptyState").hidden = shown.length !== 0;
}
function updateCart(){
  try { localStorage.setItem("aziz-asool-cart", JSON.stringify(cart)); } catch {}
  document.getElementById("cartCount").textContent = cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cartTotal").textContent = cart.some(item=>item.price == null) ? "يُحدد عند الطلب" : formatPrice(cart.reduce((sum,item)=>sum+item.price*item.qty,0));
  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(item=>`<div class="cart-item"><img src="${escapeHTML(item.image)}" alt="" width="72" height="72" loading="lazy" decoding="async"><div class="cart-item-info"><strong>${escapeHTML(item.name)}</strong><small>${item.price == null ? "السعر عند الطلب" : formatPrice(item.price)}</small><div class="quantity-controls"><button data-qty="${item.id}" data-delta="-1" aria-label="تقليل الكمية">−</button><span>${item.qty}</span><button data-qty="${item.id}" data-delta="1" aria-label="زيادة الكمية">+</button><button class="cart-item-remove" data-remove="${item.id}" aria-label="حذف ${escapeHTML(item.name)} من السلة">حذف</button></div></div></div>`).join("") : '<p class="cart-empty">سلتك فارغة حالياً.</p>';
  const clear=document.querySelector(".clear-cart");if(clear)clear.remove();if(cart.length){const b=document.createElement("button");b.className="clear-cart";b.textContent="إفراغ السلة";document.getElementById("cartItems").appendChild(b)}
}
function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200)}
function openCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("cartOverlay").classList.toggle("open",open);document.getElementById("cartDrawer").setAttribute("aria-hidden",String(!open));document.getElementById("cartToggle").setAttribute("aria-expanded",String(open))}
grid.addEventListener("click",e=>{const fav=e.target.closest("[data-favorite]");if(fav){const id=Number(fav.dataset.favorite);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];try{localStorage.setItem("aziz-asool-favorites",JSON.stringify(favorites))}catch{}renderProducts();return}const btn=e.target.closest("[data-add]");if(!btn)return;const product=products.find(p=>p.id===Number(btn.dataset.add));const existing=cart.find(i=>i.id===product.id);if(existing && existing.qty >= MAX_QUANTITY){showToast("وصلت إلى الحد الأقصى للكمية (99)");return}existing?existing.qty++:cart.push({...product,qty:1});updateCart();showToast("تمت إضافة المنتج إلى السلة")});
document.getElementById("cartItems").addEventListener("click",e=>{const remove=e.target.closest("[data-remove]");if(remove){const id=Number(remove.dataset.remove);cart=cart.filter(i=>i.id!==id);updateCart();showToast("تم حذف المنتج من السلة");return}const btn=e.target.closest("[data-qty]");if(!btn)return;const item=cart.find(i=>i.id===Number(btn.dataset.qty));if(!item)return;const next=item.qty+Number(btn.dataset.delta);if(next>MAX_QUANTITY){showToast("الحد الأقصى للكمية 99");return}if(next<=0)cart=cart.filter(i=>i.id!==item.id);else item.qty=next;updateCart()});
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("sortSelect").addEventListener("change",e=>{sortMode=e.target.value;renderProducts()});
document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b===btn));renderProducts()}));
document.querySelectorAll("[data-category]").forEach(card=>card.addEventListener("click",()=>{activeFilter=card.dataset.category;document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));renderProducts()}));
document.getElementById("cartToggle").addEventListener("click",()=>openCart(true));
document.getElementById("cartClose").addEventListener("click",()=>openCart(false));
document.getElementById("cartDrawer").addEventListener("click",e=>{if(e.target.closest(".clear-cart")){cart=[];updateCart();showToast("تم إفراغ السلة")}});
document.getElementById("cartOverlay").addEventListener("click",()=>openCart(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")openCart(false)});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.querySelector(".main-nav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open))});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelector(".main-nav").classList.remove("open");document.getElementById("menuToggle").setAttribute("aria-expanded","false")}));
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){showToast("أضف بعض المنتجات أولاً");return}
  const total=cart.some(i=>i.price == null) ? "يُحدد عند الطلب" : formatPrice(cart.reduce((s,i)=>s+i.price*i.qty,0));
  const message=encodeURIComponent(`مرحباً، أود طلب المنتجات التالية من متجر أصول:\n${cart.map(i=>`- ${i.name} × ${i.qty} — ${i.price == null ? "السعر عند الطلب" : formatPrice(i.price*i.qty)}`).join("\n")}\nالإجمالي: ${total}\nالاسم:\nالعنوان:\nرقم الهاتف:`);
  window.open("https://wa.me/249111040532?text="+message,"_blank","noopener");
});
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", e => {
    e.preventDefault();
    showToast("شكراً لاهتمامك! سيتم تفعيل الاشتراك عند ربط خدمة البريد.");
    e.target.reset();
  });
}
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();

// Cache the local storefront shell for faster repeat visits and a basic offline fallback.
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, { once: true });
}
