// save the data
// generate some html for it
// make it interactive
import { cartQuantity } from './cart.js';
import {data} from './amazon.js';
import {cart} from './cart.js';
import {RemoveItem} from './cart.js';
import {qntityFn} from './cart.js';
import { totalPriceIn,shippingPrice,updateTotal} from './orderSummary.js';
import './backendPractice.js'

let checkoutHTML = ``;
cart.forEach((item) => {
    
    const productId = item.productId;
    let matchingProduct;
    data.forEach((element)=>{
        if(productId === element.id){
            matchingProduct = element;
        }
    })
    console.log(matchingProduct);
    checkoutHTML+=
    `
    
            <div class="order-details">
                <div class="box-1 js-box-1-${item.productId}">
                    <span class="date js-mainDate${item.productId}"> Delivery Date: Tuesday, June 21 </span>
                    <div class ="innerDetails">
                        <img src="${matchingProduct.image}" class="icon">
                        <div class="innerDetails2">
                        <span class="title"> ${matchingProduct.name} </span>
                        <span class="price"> $${(matchingProduct.priceCents/100).toFixed(2)}</span>
                        
                        <span class="qty"> <span class="select${item.productId}"> Quantity: ${item.quantity} </span>
                             <button class="update js-update${item.productId}"> Update</button>
                             <span class="link${item.productId}" style="display:none">
                             <input type="number" class="ip-qty" min="1">
                             <button class="update js-save${item.productId}"> Save</button> 
                             </span>
                             <button class="update js-del" data-product-id=${item.productId} > Delete</button>
                        </span>
                        </div>
                        <div class="deliveryDate">
                           <span class="del-option"> Choose a delivery option:</span>
                           <label class="radioBtns">
                            <input type="radio" name="option${item.productId}" checked data-price = "0"> 
                            <div class="radio-text">
                                <span class="one js-normal${item.productId}"> Tuesday, June 21</span>
                                <span class="two" > FREE shipping </span>
                            </div>
                           </label>
                           <label class="radioBtns">
                            <input type="radio" name="option${item.productId}"  data-price = "4.99">
                            <div class="radio-text"  >
                                <span class="one js-fast${item.productId}"> Wednesday, June 15</span>
                                <span class="two"  > $4.99- Shipping</span>
                            </div>
                           </label>
                           <label class="radioBtns">
                            <input type="radio" name="option${item.productId}" data-price = "9.99">
                            <div class="radio-text">
                                <span class="one js-express${item.productId}"> Monday, June 15</span>
                                <span class="two"  > $9.99- Shipping</span>
                            </div>
                           </label>
                        </div>
                </div>
               
            </div>
    `;
    




});

document.querySelector(".js-data").innerHTML = checkoutHTML;
totalPriceIn();
shippingPrice();
updateTotal();
document.querySelectorAll(".js-del").forEach((link)=>{
    link.addEventListener('click',()=>{
        const productId = link.dataset.productId;
        RemoveItem(productId);
        let container = document.querySelector(`.js-box-1-${productId}`);
        container.remove();
        totalPriceIn();
        shippingPrice();
        updateTotal();
        
         let total = 0;
    cart.forEach((itm) => {
      let selected = document.querySelector(`input[name=option${itm.productId}]:checked`);
      if (selected) {
        total += parseFloat(selected.dataset.price || "0");
      }
    });
    document.querySelector(".ship").innerHTML = `$${total.toFixed(2)}`;
    })
})

document.querySelector(".checkQty").innerHTML = `${qntityFn()} items`

cart.forEach((item)=>{
            
   

    let regularDate = document.querySelector(`.js-normal${item.productId}`);
    regularDate.innerHTML = `${date(7)}`;

    let fastDate = document.querySelector(`.js-fast${item.productId}`);
    fastDate.innerHTML = `${date(5)}`;

    let expressDate = document.querySelector(`.js-express${item.productId}`);
    expressDate.innerHTML = `${date(3)}`;

     let mainDate = document.querySelector(`.js-mainDate${item.productId}`);
    mainDate.innerHTML = `Delivery Date: ${regularDate.innerHTML}`;
    document.querySelectorAll(`input[name=option${item.productId}]`).forEach((radio,index)=>{
        radio.addEventListener('change',()=>{
            if(radio.checked){
                if(index===0){
                    mainDate.innerHTML = `Delivery Date: ${regularDate.innerHTML}`;
                    shippingPrice();
                    updateTotal();
                   
                    
                }
                else if(index===1){
                   
                   mainDate.innerHTML = `Delivery Date: ${fastDate.innerHTML}`;
                   shippingPrice();
                   updateTotal();
                }
                else{
                    mainDate.innerHTML = `Delivery Date: ${expressDate.innerHTML}`;
                    shippingPrice();
                    updateTotal();
                }
            }
        })
    })



    const edit = document.querySelector(`.link${item.productId}`);

   
    document.querySelector(`.js-update${item.productId}`).addEventListener('click',()=>{
        
   edit.style.display ="inline";
   updateTotal();

   
    
 
  
})
;
const edit2 = document.querySelector(`.js-save${item.productId}`)
  edit2.addEventListener('click',()=>{
                 const newQty = document.querySelector(`.ip-qty`).value;

        let update = document.querySelector(`.select${item.productId}`);
   update.innerHTML = `Quantity: ${newQty}`;
      edit.style.display ="none";
      item.quantity = Number(newQty);
      document.querySelector(".checkQty").innerHTML=`${qntityFn()} items`;
      totalPriceIn();
      shippingPrice();
      updateTotal();
   });

});

function date(offsetDays){
     const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
     const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const  today = new Date();
    today.setDate(today.getDate()+offsetDays);
    const day = today.getDay();
    const todayDate = today.getDate();
    const month = today.getMonth();
    return `${days[day]}, ${months[month]} ${todayDate}`
}

