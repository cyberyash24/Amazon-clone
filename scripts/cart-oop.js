let cart = {
    cartItems : undefined,
    fromLocalStorage() { this.cartItems = JSON.parse(localStorage.getItem('cart-oop')) 
if(!this.cartItems){
  this.cartItems = 
[{
  productId : "p1",
  quantity:2,
},{
  productId : "p2",
  quantity: 1,
}]; 
};
},
addToStorage(){
  localStorage.setItem('cart-oop',JSON.stringify(this.cartItems));
},
 cartQuantity(button){
        const productId = button.dataset.productId;
        const quantityInput = button.parentElement.querySelector('#ip').value;
        const qty = parseInt(quantityInput,10) || 1;
        //find the product
         // push the qty in the elment cart
         let index = this.cartItems.findIndex(element => element.productId === productId);
       if(index !== -1){
        this.cartItems[index].quantity += qty;
        addToStorage()
       }
        else{
            this.cartItems.push({
            productId: productId,
            quantity: qty,
            
        
        }
      )

      this.addToStorage();
      }
     let cartQuantity = 0;
     
        this.cartItemst.forEach((item)=>{
        cartQuantity += item.quantity;
        document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;

        
        
        

        
      })
      
     
         
        
   



},
 RemoveItem(prodctId){
  let newCart = [];
  this.cartItems.forEach((cartItem)=>{
    if(cartItem.productId !== prodctId){
     newCart.push(cartItem);
    }
  })
  this.cartItems = newCart;
  this.addToStorage();
  document.querySelector(".checkQty").innerHTML = `${qntityFn()} items`;

    

  
  
},
qntityFn(){
  let total = 0;
  this.cartItems.forEach((item)=>{
    total += item.quantity;

  })
   return total;
 
} 
};
cart.fromLocalStorage();


let Buisnesscart = {
    cartItems : undefined,
    fromLocalStorage() { this.cartItems = JSON.parse(localStorage.getItem('cart-buisness')) 
if(!this.cartItems){
  this.cartItems = 
[{
  productId : "p1",
  quantity:2,
},{
  productId : "p2",
  quantity: 1,
}]; 
};
},
addToStorage(){
  localStorage.setItem('cart-buisness',JSON.stringify(this.cartItems));
},
addItem(id,qty){
   let index = this.cartItems.findIndex(el => el.prodctId === productId);
   if(index===-1){
    this.cartItems[index].quantity += qty;
   }
   else{
    this.cartItems.push({prodctId , quantity:qty});

   }
   this.addToStorage();
   
},
 cartQuantity(button){
        const productId = button.dataset.productId;
        const quantityInput = button.parentElement.querySelector('#ip').value;
        const qty = parseInt(quantityInput,10) || 1;
        //find the product
         // push the qty in the elment cart
        this.addItem(productId,qty);
     let cartQuantity = 0;
     
        this.cartItemst.forEach((item)=>{
        cartQuantity += item.quantity;
        document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;

        
        
        

        
      })
      
     
         
        
   



},
 RemoveItem(prodctId){
  let newCart = [];
  this.cartItems.forEach((cartItem)=>{
    if(cartItem.productId !== prodctId){
     newCart.push(cartItem);
    }
  })
  this.cartItems = newCart;
  this.addToStorage();
  document.querySelector(".checkQty").innerHTML = `${qntityFn()} items`;

    

  
  
},
qntityFn(){
  let total = 0;
  this.cartItems.forEach((item)=>{
    total += item.quantity;

  })
   return total;
 
} 
};
Buisnesscart.fromLocalStorage();

console.log(cart);
console.log(Buisnesscart);





