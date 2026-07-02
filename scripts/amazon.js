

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
                <input placeholder="Quantity" list="quantity">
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
                 <button class="btnOne">
                    Add to Cart
                </button>
                
                </div>`
    

})

document.querySelector(".js-data").innerHTML = dataHTML;
