const WHATSAPP_NUMBER = "22896041716"; // Indicatif du Togo + numéro fourni
const products = [
  {id:1,name:"Poulet braisé entier",description:"Un poulet local grillé, généreux et convivial.",price:4000,tag:"À PARTAGER",image:"https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=80"},
  {id:2,name:"Demi-poulet braisé",description:"La belle portion pour un repas gourmand.",price:2500,tag:"POPULAIRE",image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=80"},
  {id:3,name:"Poulet + accompagnement",description:"Poulet savoureux avec un accompagnement au choix.",price:2500,tag:"MENU COMPLET",image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80"},
  {id:4,name:"Ailes de poulet",description:"De délicieuses pièces à partager ou à savourer.",price:2000,tag:"GOURMAND",image:"https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80"},
  {id:5,name:"Quart de poulet",description:"Une portion pratique, pleine de saveur.",price:1800,tag:"PETITE FAIM",image:"https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80"},
{id:6,name:"Accompagnement",description:"Attiéké, frites ou autre selon disponibilité.",price:1000,tag:"À AJOUTER",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80"},
  {id:7,name:"Poulet mayo",description:"Poulet tendre accompagné d’une sauce mayonnaise onctueuse.",price:2500,tag:"COUP DE CŒUR",image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80"}
];
const cart = {};
const formatPrice = n => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";

function renderMenu(){
  document.getElementById("menuGrid").innerHTML = products.map(p => `
    <article class="food-card">
      <div class="food-photo" style="background-image:url('${p.image}')"><span class="food-tag">${p.tag}</span></div>
      <div class="food-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="food-bottom"><span class="food-price">${formatPrice(p.price)}</span>
        <button class="add-btn" type="button" onclick="addToCart(${p.id})">+ Ajouter</button></div>
      </div>
    </article>`).join("");
}
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();document.getElementById("commande").scrollIntoView({behavior:"smooth",block:"start"});}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];renderCart();}
function renderCart(){
  const entries=products.filter(p=>cart[p.id]);
  const count=entries.reduce((sum,p)=>sum+cart[p.id],0);
  const total=entries.reduce((sum,p)=>sum+p.price*cart[p.id],0);
  document.getElementById("cartCount").textContent=count+" article"+(count>1?"s":"");
  document.getElementById("cartTotal").textContent=formatPrice(total);
  document.getElementById("cartItems").innerHTML=entries.length?entries.map(p=>`
    <div class="cart-row"><div><strong>${p.name}</strong><small>${formatPrice(p.price)} / unité</small></div>
    <div class="cart-controls"><button type="button" aria-label="Retirer un ${p.name}" onclick="changeQty(${p.id},-1)">−</button><b>${cart[p.id]}</b><button type="button" aria-label="Ajouter un ${p.name}" onclick="changeQty(${p.id},1)">+</button></div></div>`).join(""):`<div class="empty-cart">Votre panier est encore vide.<br><a href="#menu">Voir le menu →</a></div>`;
}
document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const error=document.getElementById("formError");error.textContent="";
  const entries=products.filter(p=>cart[p.id]);
  if(!entries.length){error.textContent="Ajoutez au moins un produit à votre panier avant d'envoyer la commande.";return;}
  const name=document.getElementById("customerName").value.trim();
  const phone=document.getElementById("customerPhone").value.trim();
  if(!name||!phone){error.textContent="Veuillez renseigner votre nom et votre numéro de téléphone.";return;}
  const total=entries.reduce((sum,p)=>sum+p.price*cart[p.id],0);
  const lines=entries.map(p=>`• ${p.name} x${cart[p.id]} — ${formatPrice(p.price*cart[p.id])}`);
  const message=[
    "Bonjour Mon bon poulet ! Je souhaite passer une commande.",
    "", "COMMANDE :", ...lines, "", `Total estimé : ${formatPrice(total)}`,
    "", `Nom : ${name}`, `Téléphone : ${phone}`,
    `Mode : ${document.getElementById("orderType").value}`,
    `Heure souhaitée : ${document.getElementById("orderTime").value.trim()||"À confirmer"}`,
    `Adresse / quartier : ${document.getElementById("customerAddress").value.trim()||"À préciser"}`,
    `Note : ${document.getElementById("customerNote").value.trim()||"Aucune"}`,
    "", "Merci de me confirmer la disponibilité et le montant final."
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderMenu();renderCart();