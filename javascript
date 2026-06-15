let items = [];
let stock = {};

/* LOGIN */
function login(){

let shop = document.getElementById("shop").value;
let owner = document.getElementById("owner").value;
let phone = document.getElementById("phone").value;

if(!shop || !owner || !phone){
alert("Fill all fields");
return;
}

document.getElementById("loginPage").style.display = "none";
document.getElementById("dashboard").style.display = "block";

document.getElementById("topBar").innerText =
shop + " | " + owner + " | " + phone;

document.getElementById("shopInfo").innerText =
"Shop: " + shop + " | Owner: " + owner + " | Phone: " + phone;
}

/* TAB SWITCH */
function showTab(tabId){

document.querySelectorAll(".tab").forEach(t=>{
t.classList.remove("active");
});

document.getElementById(tabId).classList.add("active");
}

/* ADD ITEM */
function addItem(){

let item = document.getElementById("item").value;
let qty = Number(document.getElementById("qty").value);
let price = Number(document.getElementById("price").value);

if(!item || qty <= 0 || price <= 0){
alert("Invalid item");
return;
}

items.push({
item,
qty,
price,
total: qty * price
});

renderInvoice();
clearInputs();
}

/* RENDER INVOICE */
function renderInvoice(){

let html = "";
let total = 0;

items.forEach((i)=>{
total += i.total;
html += `<div class="item">${i.item} | ${i.qty} x ${i.price} = ${i.total}</div>`;
});

document.getElementById("list").innerHTML = html;
document.getElementById("total").innerText = total;
}

/* CLEAR INPUTS */
function clearInputs(){
document.getElementById("item").value = "";
document.getElementById("qty").value = "";
document.getElementById("price").value = "";
}

/* STOCK */
function addStock(){

let item = document.getElementById("sitem").value;
let qty = Number(document.getElementById("sqty").value);

if(!item || qty <= 0){
alert("Invalid stock");
return;
}

stock[item] = (stock[item] || 0) + qty;

renderStock();
}

/* RENDER STOCK */
function renderStock(){

let html = "";

for(let k in stock){
html += `<div class="item">${k} = ${stock[k]}</div>`;
}

document.getElementById("stockList").innerHTML = html;
}

/* PRINT */
function printBill(){
window.print();
}

/* RESET */
function resetAll(){
items = [];
stock = {};
renderInvoice();
renderStock();
}