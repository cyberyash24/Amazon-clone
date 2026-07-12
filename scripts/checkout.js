// save the data
// generate some html for it
// make it interactive
import { cartQuantity } from './cart.js';
import {data} from './amazon.js';
import {cart} from './cart.js';
import {RemoveItem} from './cart.js';
import {qntityFn} from './cart.js';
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
                    <span class="date"> Delivery Date: Tuesday, June 21 </span>
                    <div class ="innerDetails">
                        <img src="${matchingProduct.image}" class="icon">
                        <div class="innerDetails2">
                        <span class="title"> ${matchingProduct.name} </span>
                        <span class="price"> $${(matchingProduct.priceCents/100).toFixed(2)}</span>
                        
                        <span class="qty"> <span class="select${item.productId}"> Quantity: ${item.quantity} </span>
                             <button class="update js-update${item.productId}"> Update</button>
                             <span class="link${item.productId}" style="display:none">
                             <input type="number" class="ip-qty">
                             <button class="update js-save${item.productId}"> Save</button> 
                             </span>
                             <button class="update js-del" data-product-id=${item.productId} > Delete</button>
                        </span>
                        </div>
                        <div class="deliveryDate">
                           <span class="del-option"> Choose a delivery option:</span>
                           <label class="radioBtns">
                            <input type="radio" name="option${item.productId}"> 
                            <div class="radio-text">
                                <span class="one"> Tuesday, June 21</span>
                                <span class="two"> FREE shipping </span>
                            </div>
                           </label>
                           <label class="radioBtns">
                            <input type="radio" name="option${item.productId}">
                            <div class="radio-text">
                                <span class="one"> Wednesday, June 15</span>
                                <span class="two"> $4.99- Shipping</span>
                            </div>
                           </label>
                           <label class="radioBtns">
                            <input type="radio" name="option${item.productId}">
                            <div class="radio-text">
                                <span class="one"> Monday, June 15</span>
                                <span class="two"> $9.99- Shipping</span>
                            </div>
                           </label>
                        </div>
                </div>
               
            </div>
    `;
    



});

document.querySelector(".js-data").innerHTML = checkoutHTML;

document.querySelectorAll(".js-del").forEach((link)=>{
    link.addEventListener('click',()=>{
        const productId = link.dataset.productId;
        RemoveItem(productId);
        let container = document.querySelector(`.js-box-1-${productId}`);
        container.remove();
    })
})

document.querySelector(".checkQty").innerHTML = `${qntityFn()} items`

cart.forEach((item)=>{
            const edit = document.querySelector(`.link${item.productId}`);


 
   
    document.querySelector(`.js-update${item.productId}`).addEventListener('click',()=>{
        
   edit.style.display ="inline";
   
    
 
  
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
   });

});

  