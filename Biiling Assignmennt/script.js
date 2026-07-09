let productInfo=[];
const transactionHistory=[]
const addBtn=document.getElementById("add-item-btn")
const cartTable=document.getElementById("cart-item")
const tableBody=document.getElementById("table-body")
const bill=document.getElementById("billing-summary")
const invoiceBtn=document.getElementById("invoice-btn")

invoiceBtn.addEventListener("click",generateInvoice)

addBtn.addEventListener("click",addCartItem)

document.addEventListener("DOMContentLoaded",()=>{
productInfo= JSON.parse(localStorage.getItem("cart-items"))||[]
  // transactionHistory load, display transaction History
console.log(productInfo)
cartTable.style.display="table"
productInfo.forEach((item)=>{

displayCartItem(item)}
)
cartBilling()

})

function storeData(){
localStorage.setItem("cart-items",JSON.stringify(productInfo))
}
// ES6 = template literals

//function generateInvoice(){
//const invoiceNo=`Inv-${Date.now()}`
//const currDate=new Date().toLocaleDateString()
//const {grandTotal} =totalSum()

   // diplay voice 
   // obj={invoiceNo,currDate,productInfo,grandTotal,gst}
   // transactionHistory.push(obj)
   //  store updated  array(transactionHistory)in local storage. 
//}

function generateInvoice() {

    const invoice = document.getElementById("invoice");

    const invoiceNo = `INV-${Date.now()}`;
    const currDate = new Date().toLocaleDateString("en-IN");

    const { subtotal, gst, grandTotal } = totalSum();

    let rows = "";

    productInfo.forEach((item) => {
        rows += `
        <tr>
            <td>${item.prdCode}</td>
            <td>${item.prdName}</td>
            <td>${item.prdPrice}</td>
            <td>${item.prdQuantity}</td>
            <td>${item.toalAmmount}</td>
        </tr>
        `;
    });

    invoice.innerHTML = `
        <h2>Invoice</h2>

        <p><b>Invoice No :</b> ${invoiceNo}</p>
        <p><b>Date :</b> ${currDate}</p>

        <table border="1" cellpadding="8">
            <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
            </tr>

            ${rows}

        </table>

        <br>

        <p><b>Subtotal :</b> ₹${subtotal}</p>
        <p><b>GST :</b> ₹${gst}</p>
        <h3><b>Grand Total :</b> ₹${grandTotal}</h3>

        <button onclick="window.print()">Print Invoice</button>
    `;
}

function addCartItem(){
const prdCode= document.getElementById("prd-code").value.trim()
const prdName= document.getElementById("prd-Name").value
const prdPrice=Number(document.getElementById("prd-price").value)
const prdQuantity=Number(document.getElementById("prd-quantity").value)
if(prdCode==="" || prdName==="" || prdPrice<=0|| prdQuantity<=0){
alert("Enter valid data")
return;
};
cartTable.style.display="table"

const Total_Ammount=prdPrice*prdQuantity;
const id=Date.now()
const item={
    id,
    prdCode,
    prdName,
    prdPrice,
    prdQuantity,
    toalAmmount:Total_Ammount
}

productInfo.push(item)
displayCartItem(item) 
storeData() 
//cartBilling()
}

function totalSum(){
const subtotal=productInfo.reduce((acc,item)=>{ return acc+(item.prdPrice*item.prdQuantity)},0);
const gst=subtotal*0.18;
const grandTotal=subtotal+gst
return {subtotal,gst,grandTotal}
}
// destructuring
function cartBilling(){
const {subtotal,gst,grandTotal}=totalSum()

bill.innerHTML=`<h1>Billing summary</h1>
<span>Subtotal:${subtotal}</span><br>
<span>GST:${gst}</span><br>
<span>Grand Total:${grandTotal}</span><br>
`
}

function displayCartItem(item){
console.log(item)

    const row=document.createElement("tr")
    row.id=item.id
    const prdCode_cell=document.createElement("td");
    prdCode_cell.textContent=item.prdCode;
    const prdName_cell=document.createElement("td");
    prdName_cell.textContent=item.prdName
    const prdPrice_cell=document.createElement("td");
    prdPrice_cell.textContent=item.prdPrice;
    const prdQuantity_cell=document.createElement("td");
    prdQuantity_cell.textContent=item.prdQuantity;
    const Total_Ammount_cell=document.createElement("td");
    Total_Ammount_cell.textContent=item.toalAmmount
    const del_cell=document.createElement("td")

    const prd_del_btn=document.createElement("button")
    prd_del_btn.textContent="Delete"
    prd_del_btn.addEventListener("click",()=>deleteCartItem(item.id))

    del_cell.appendChild(prd_del_btn)

    row.append(prdCode_cell,prdName_cell,prdPrice_cell,prdQuantity_cell,Total_Ammount_cell,del_cell)
    tableBody.appendChild(row);
}

function deleteCartItem(id){
productInfo=productInfo.filter((item)=>item.id!==id)
const row=document.getElementById(id)

row.remove()
storeData()
if(productInfo.length===0){
cartTable.style.display="none"
}

}

// destructuring , rest operator,spread operator, module export/i