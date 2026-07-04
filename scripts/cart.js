export let cart = [];
export function cartQuantity(button){
            const productName = button.dataset.productName;
        const quantityInput = button.parentElement.querySelector('#ip').value;
        const qty = parseInt(quantityInput,10) || 1;
        let index =cart.findIndex(element=>element.productName === productName);
        // push the qty in the elment cart
       if(index !== -1){
        cart[index].quantity += qty;
       }
        else{
            cart.push({
            productName: productName,
            quantity: qty,
        
        })}
     let cartQuantity = 0;
        cart.forEach((item)=>{
        cartQuantity += item.quantity
        document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;

        
      })
        console.log(cart);
        console.log(cartQuantity);  




}