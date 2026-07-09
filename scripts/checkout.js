// save the data
// generate some html for it
// make it interactive
import {data} from './amazon.js';
import {cart} from './cart.js';
import {RemoveItem} from './cart.js';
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
                        
                        <span class="qty"> Quantity: ${item.quantity}
                             <button class="update"> Update</button>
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
    `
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