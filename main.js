const $ = s => document.querySelector(s);
const money = n => "₹" + Math.round(n).toLocaleString("en-IN");
let cart = JSON.parse(localStorage.getItem("sipCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("sipWish") || "[]");
let category = "All", coupon = 0, activeProduct = null;

function save(){localStorage.setItem("sipCart",JSON.stringify(cart));localStorage.setItem("sipWish",JSON.stringify(wishlist));}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
function renderProducts(){
 let list=products.filter(p=>category==="All"||p.category===category);
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image" data-product="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span><button class="heart ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><div class="product-meta">${p.category} · ICED</div><h3 class="product-title" data-product="${p.id}">${p.name}</h3><p class="product-desc">${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">Quick add +</button></div></div></article>`).join("");
}
function add(id,details="",qty=1,extra=0){const p=products.find(x=>x.id===id);const line=cart.find(x=>x.id===id&&x.details===details&&x.extra===extra);if(line)line.qty+=qty;else cart.push({id,name:p?.name||"Your Custom Creation",price:(p?.price||199)+extra,image:p?.image||products[3].image,details,extra,qty});save();renderCart();toast("A lovely choice. Added to your bag.");}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0);$("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;$("#wishCount").textContent=wishlist.length;
 $("#cartItems").innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-row"><img src="${x.image}" alt=""><div><h4>${x.name}</h4><small>${x.details||"Made for your moment"}</small><div class="qty"><button data-qty="${i}" data-delta="-1">−</button>${x.qty}<button data-qty="${i}" data-delta="1">+</button></div></div><div><b>${money(x.price*x.qty)}</b><button class="remove" data-remove="${i}">×</button></div></div>`).join(""):`<div class="empty">Your bag is waiting for a little something.</div>`;
 const sub=cart.reduce((s,x)=>s+x.price*x.qty,0),off=Math.round(sub*coupon/100),total=sub-off;
 $("#subtotal").textContent=money(sub);$("#discount").textContent=money(off);$("#total").textContent=money(total);$("#checkoutTotal").textContent=money(total);$("#cartBottom").style.display=cart.length?"block":"none";
}
function renderWishlist(){$("#wishItems").innerHTML=wishlist.length?wishlist.map(id=>{const p=products.find(x=>x.id===id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="qty"><button data-add="${p.id}">Add to bag +</button></div></div><button class="remove" data-wish="${p.id}">♥</button></div>`}).join(""):`<div class="empty">The things you love will live here.</div>`;}
function openPanel(id){$("#overlay").classList.add("show");$(id).classList.add("open")}
function closeAll(){$("#overlay").classList.remove("show");document.querySelectorAll(".drawer,.modal").forEach(x=>x.classList.remove("open"))}
function openProduct(id){activeProduct=products.find(p=>p.id===id);if(!activeProduct)return;$("#modalImage").src=activeProduct.image;$("#modalImage").alt=activeProduct.name;$("#modalCategory").textContent=activeProduct.category+" · SIP THEORY";$("#modalName").textContent=activeProduct.name;$("#modalDescription").textContent=activeProduct.desc;$("#modalPrice").textContent=money(activeProduct.price);$("#drinkSize").value="0";$("#drinkQuantity").value=1;openPanel("#productModal")}
$("#productGrid").addEventListener("click",e=>{const a=e.target.closest("[data-add]"),w=e.target.closest("[data-wish]"),p=e.target.closest("[data-product]");if(a){e.stopPropagation();add(+a.dataset.add)}else if(w){e.stopPropagation();toggleWish(+w.dataset.wish);renderProducts()}else if(p)openProduct(+p.dataset.product)});
$("#modalAddToCart").onclick=()=>{if(!activeProduct)return;const qty=Math.max(1,Math.min(10,+$("#drinkQuantity").value||1)),extra=+$("#drinkSize").value;add(activeProduct.id,extra? "Large size":"Regular size",qty,extra);closeAll()};
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderCart();renderWishlist();toast(wishlist.includes(id)?"Saved to your wishlist":"Removed from wishlist")}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("#sortSelect").addEventListener("change",renderProducts);
$("#cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const i=+q.dataset.qty;cart[i].qty+=+q.dataset.delta;if(cart[i].qty<1)cart.splice(i,1);save();renderCart()}if(r){cart.splice(+r.dataset.remove,1);save();renderCart()}});
$("#wishItems").addEventListener("click",e=>{const a=e.target.closest("[data-add]"),w=e.target.closest("[data-wish]");if(a)add(+a.dataset.add);if(w){toggleWish(+w.dataset.wish);renderWishlist()}});
$("#cartBtn").onclick=()=>openPanel("#cartDrawer");$("#wishlistBtn").onclick=()=>{renderWishlist();openPanel("#wishDrawer")};$("#overlay").onclick=closeAll;document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeAll);
$("#applyCoupon").onclick=()=>{const code=$("#couponInput").value.trim().toUpperCase();coupon=code==="SIP10"?10:0;$("#couponMsg").textContent=coupon?"Lovely! 10% has been applied.":"That code didn't work. Try SIP10.";renderCart()};
$("#addCustom").onclick=()=>{const details=`${$("#base").value} · ${$("#milk").value} · ${$("#sweet").value}`;cart.push({id:"custom-"+Date.now(),name:"Your Custom Creation",price:199,image:products[3].image,details,qty:1});save();renderCart();toast("Your creation is in the bag!")};
$("#checkoutBtn").onclick=()=>{if(!cart.length)return;closeAll();$("#overlay").classList.add("show");$("#checkoutModal").classList.add("open")};
$("#checkoutForm").onsubmit=e=>{e.preventDefault();const data=new FormData(e.target),order="ST"+Math.random().toString(36).slice(2,8).toUpperCase(),total=cart.reduce((s,x)=>s+x.price*x.qty,0)*(1-coupon/100);$("#checkoutContent").hidden=true;$("#successContent").hidden=false;$("#orderMessage").textContent=`Thank you, ${data.get("name")}! Your demo order ${order} has been placed for ${money(total)}. This is a frontend demo; no payment or delivery request was made.`;cart=[];coupon=0;save();renderCart()};
$("#continueShopping").onclick=()=>{closeAll();$("#checkoutContent").hidden=false;$("#successContent").hidden=true;$("#checkoutForm").reset();$("#shop").scrollIntoView({behavior:"smooth"})};
$("#newsletterForm").onsubmit=e=>{e.preventDefault();$("#newsletterMsg").textContent="You're on the list. Thanks for stopping by!";e.target.reset()};
$("#searchBtn").onclick=()=>{const q=prompt("What are you in the mood for?");if(q){const found=products.find(p=>p.name.toLowerCase().includes(q.toLowerCase())||p.category.toLowerCase().includes(q.toLowerCase()));if(found){category=found.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.category===category));renderProducts();$("#shop").scrollIntoView({behavior:"smooth"})}else toast("No exact match. Try coffee, matcha, tea or fizz.")}};
$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");
renderProducts();renderCart();renderWishlist();