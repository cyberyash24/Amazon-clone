
import {cart} from './cart.js';
function renderStars(Stars){
    let fullStars = Math.floor(Stars);
    let halfStar = Stars%1 >= 0.5 ? 1:0;
    let emptyStars = 5 - fullStars - (halfStar ? 1:0);
    let html = ``;
    for(let i=0;i<fullStars;i++){
        html += `<ion-icon name="star"></ion-icon>`;
    }
    if(halfStar){
        html += `<ion-icon name="star-half"></ion-icon>`;
    }
    for(let i=0;i<emptyStars;i++){
        html += `<ion-icon name="star-outline"></ion-icon>`;
    }
    return html;
}
const data = [{
   
    image:"icon1.jpg",
    name:"4-Pair Cotton Socks",
    rating : {
        stars :3.5,
        review :87},
    priceCents : 1099
}, {
    image:"box2.webp",
    name:"Intermediate Basketball",
    rating:{
        stars:4.5,
        review:443,
    },
    priceCents:2099

},{
    image:"box3.webp",
    name:"4-pair of cotton t-shirts",
    rating:{
        stars:3,
        review:2200
    },
    priceCents:975
},{
    image:"box4.webp",
    name:"2-slot toaster",
    rating:{
        stars:3,
        review:2200,
    },
    priceCents:1899

},{
    image:"img5.webp",
    name:"Gray Sweatshirt",
    rating:{
        stars:4.5,
        review:300,
    },
    priceCents:1899,
},{
    image:"img6.webp",
    name:"Set of plates for dining",
    rating:{
     stars:4,
     review:1100,
    },
    priceCents: 6500},
{image:"img7.webp",
name:"1 TB Portable Hard Drive",
rating:{
    stars:4,
    review: 5000,
},
priceCents: 6000000
},
{
    image:"img8.webp",
    name:"Sandisk 128 GB pen drive",
    rating:{
        stars:5,
        review:2000
    },
    priceCents: 5000
},{
    image:"img9.webp",
    name:"Hair Dryer",
    rating:{
        stars:3.5,
        review:800
    },
    priceCents: 3000,
},{
    image:"img10.webp",
    name:"Wireless Mouse",
    rating:{
        stars:4,
        review:1300
    },
    priceCents: 3500
},{
    image:"img11.webp",
    name:"Gaming Keyboard",
    rating:{
        stars:4.5,
        review:600
    },
    priceCents: 5000
},{
    image:"img12.webp",
    name:"Computer Monitor",
    rating:{
        stars:4.5,
        review:800
    },
    priceCents: 15000
}]
let dataHTML = '';

data.forEach((item) => {
    const stars = renderStars(item.rating.stars);
        dataHTML += `

    <div class="boxOne">
                <img src="${item.image}">
                <span> ${item.name} </span>
                <div class="rate2">
                    ${stars}
                    <span> ${item.rating.review} </span>
                </div>
                <span class = "spanTwo">
                    $ ${ (item.priceCents / 100).toFixed(2) }
                     
                </span>
                <input placeholder="Quantity" list="quantity" id="ip">
                <datalist id="quantity" list="quantities">
                    <option> 1</option>
                    <option> 2</option>
                    <option> 3</option>
                    <option> 4</option>
                    <option> 5</option>
                    <option>6</option>
                    <option> 7</option>
                    <option> 8</option>
                    <option> 9</option>

                 </datalist>
                 <span class="added"> </span>
                 <button class="btnOne js-add-to-cart" data-product-name="${item.name}">
                
                    Add to Cart
                    
                </button>
                
                </div>`
    

})

document.querySelector(".js-data").innerHTML = dataHTML;
    document.querySelectorAll(".js-add-to-cart").forEach((button)=>{
    button.addEventListener('click', ()=>{
        //added
        const addedSpan = button.parentElement.querySelector(".added");
        addedSpan.innerHTML = 'Added to cart';
        //timeout
        setTimeout(()=>{
            addedSpan.innerHTML = "";
        },500);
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
    });
    
})



