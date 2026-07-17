// save the data
// generate some html
// add some interactivity
import { qntityFn,cart } from "./cart.js";
import { data } from "./amazon.js";
let newData = ` <span class="summ"> Order Summary</span>
                    <div class="parent-box2">
                    <div class="box-2-data">
                        <span> Items <span class="placeOrderQty">3</span> </span>
                        <span class="js-beforeTax"> $42.75 </span>
                    </div>
                    <div class="box-2-data">
                        <span> Shipping & Handling: </span>
                        <span class="ship" > $0 <hr></span>
                        
                    </div>
                    <div class="box-2-data">
                        <span> Total Before Tax: </span>
                        <span class="js-totalBtax"> $47.74 </span>
                    </div>
                    <div class="box-2-data">
                        <span> Estimated tax(10%) </span>
                        <span class="tax"> $4.77 </span>
                    </div>
                    <hr>
                    <div class="box-2-finalTotal">
                        <span class="totalText"> Total </span>
                        <span class="totalText js-finalTotal"> $52.51 </span>
                    </div>
                    <button class="placeOrder"> Place your order</button>
                    </div>

`;

document.querySelector(".box-2").innerHTML = newData;


document.querySelector(".placeOrderQty").innerHTML = `(${qntityFn()}):`;

export function totalPriceIn(){
let totalPrice = 0;

cart.forEach((item)=>{
   let matchProduct = data.find(product=>
    product.id === item.productId
   )
   if(matchProduct){
    let itemPrice = matchProduct.priceCents;
    totalPrice += itemPrice * item.quantity;

   }
   document.querySelector(".js-beforeTax").innerHTML =`$${Math.round((totalPrice/100).toFixed(2))}`;
   document.querySelector(".placeOrderQty").innerHTML = `(${qntityFn()}):`;
   
   
});
return totalPrice/100;



}
    
export function shippingPrice() {
  let shipPrice = document.querySelector(".ship");

  cart.forEach((item) => {
    document.querySelectorAll(`input[name=option${item.productId}]`).forEach((radio) => {
      radio.addEventListener("change", () => {
        let total = 0;

        // recalc shipping fresh across all products
        cart.forEach((itm) => {
          let selected = document.querySelector(`input[name=option${itm.productId}]:checked`);
          if (selected && selected.dataset.price) {
            total += parseFloat(selected.dataset.price);
          }
        });

        shipPrice.innerHTML = `$${total.toFixed(2)} <hr>`;
        let subTotal = totalPriceIn();
        let beforeTax = (total + subTotal);
        document.querySelector(".js-totalBtax").innerHTML = `$${beforeTax.toFixed(2)}`;
        let tax = beforeTax * 0.10;
        document.querySelector(".tax").innerHTML = `$${tax.toFixed(2)}`

        let totalAfterTax = beforeTax + tax
        document.querySelector(".js-finalTotal").innerHTML = `$${totalAfterTax.toFixed(2)}`;
        
        
      });
    });
    
  });
}
shippingPrice();

export function updateTotal(){
  let subTotal = totalPriceIn();
  cart.forEach((item)=>{
    let selected = document.querySelector(`input[name=option${item.productId}]:checked`);
    if(selected && selected.dataset.price){
      let shippingCost = selected.dataset.price/100;
      let totalBeforeTax = subTotal + shippingCost;
      let tax = totalBeforeTax * 0.10;
      let totalAfterTax = totalBeforeTax + tax;
      document.querySelector(".ship").innerHTML = `$${shippingCost.toFixed(2)} <hr>`;
      document.querySelector(".js-totalBtax").innerHTML  = `$${totalBeforeTax.toFixed(2)}`;
      document.querySelector(".tax").innerHTML = `$${tax.toFixed(2)}`;
      document.querySelector(".js-finalTotal").innerHTML = `$${totalAfterTax.toFixed(2)}`;
    }
  })
}
