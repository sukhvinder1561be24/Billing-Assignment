let productInfo=[];
const addBtn=document.getElementById("add-item-btn")
const cartTable=document.getElementById("cart-item")
const tableBody=cartTable.createElement("tbody")
const bill=document.getElementById("billing-summary")
const invoiceBtn=document.getElementById("invoice-btn")
invoiceBtn.addEventListener("click",cartBilling)

console.log(tableBody)

addBtn.addEventListener("click",addCartItem)


function addCartItem(){
    const prdCode= document.getElementById("prd-code").value
    const prdName= document.getElementById("prd-name").value
    const prdPrice= document.getElementById("prd-prc").value
    const prdQuantity= document.getElementById("prd-qty").value

    const Total_Amount= prdPrice*prdQuantity;

    if (prdCode==="" || prdName==="" || prdPrice==="" || prdQuantity==="")  return ;


    productInfo.push({prdCode, prdName, prdPrice, prdQuantity, totalAmount: Total_Amount})
    console.log(ProductInfo)

    displayCartItem()
}

function totalSum(){
    const subtotal=productInfo.reduce((ActiveXObject,item)=>{ return acc+(item.prdPrice*item.prdQuantity)},0);
    const gst=subtotal*0.18;
    const grandTotal=subtotal+gst
}

function cartBilling(){
    bill.innerHtml= <h1> Billing Summary</h1>
    <span>Subtotal:${subtotal}</span><br>
    <span>Gst: ${gst}</span>
}

function storeData(){
    localStorage.setItem("cart-items", JSON.stringify(productInfo))
}

//Es6 =template literals

function generateInvoice(){
    const invoiceNo= `Invv-${Date.now}`
    console.log(invoiceNo)
    const currDate=Date.now().toLocaleDateString()
    console.log(currDate)
}

function displayCartItem(){
    productInfo.forEach((item)=>{
        const row=document.createElement("tr")

        const prdCode_cell= document.createElement("td")
        prdCode_cell.textContent=item.prdCode;
        
        const prdName_cell= document.createElement("td")
        prdName_cell.textContent=item.prdName;
        const prdPrice_cell= document.createElement("td")
        prdPrice_cell.textContent=item.prdPrice;
        const prdQuantity_cell= document.createElement("td")
        prdQuantity_cell.textContent=item.prdQuantity;
        const Total_Amount_cell= document.createElement("td")
        Total_Amount_cell.textContent=item.totalAmount;
    
        const prd_del_btn= document.createElement("button")
        prd_del_btn.textContent= "Delete"

        row.append(prdCode_cell, prdName_cell, prdPrice_cell, prdQuantity_cell, Total_Amount_cell)
        tableBody.appendChild(row)
    })
}

function deleteCartItem(id){
    productInfo.productInfo.filter((item)=> item.id !== id)
    const row= Document.getElementById(id)
    row.remove();

    if (productInfo.length===0){
        cartTable.style.display="none"
}
}