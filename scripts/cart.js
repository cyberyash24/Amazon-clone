export let cart = JSON.parse(localStorage.getItem('cart')) 
if(!cart){
  cart = 
[{
  productId : "p1",
  quantity:2,
},{
  productId : "p2",
  quantity: 1,
}]; 
};
function addToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}
export function cartQuantity(button){
            const productId = button.dataset.productId;
        const quantityInput = button.parentElement.querySelector('#ip').value;
        const qty = parseInt(quantityInput,10) || 1;
        //find the product
         // push the qty in the elment cart
         let index = cart.findIndex(element => element.productId === productId);
       if(index !== -1){
        cart[index].quantity += qty;
        addToStorage()
       }
        else{
            cart.push({
            productId: productId,
            quantity: qty,
            
        
        }
      )

      addToStorage();
      }
     let cartQuantity = 0;
     
        cart.forEach((item)=>{
        cartQuantity += item.quantity;
        document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;

        
        
        

        
      })
      
     
        console.log(cart);
        console.log(cartQuantity);  
        
   



}
export function RemoveItem(prodctId){
  let newCart = [];
  cart.forEach((cartItem)=>{
    if(cartItem.productId !== prodctId){
     newCart.push(cartItem);
    }
  })
  cart = newCart;
  addToStorage();
  document.querySelector(".checkQty").innerHTML = `${qntityFn()} items`;

    

  
  
}
export function qntityFn(){
  let total = 0;
  cart.forEach((item)=>{
    total += item.quantity;

  })
   return total;
 
} 
