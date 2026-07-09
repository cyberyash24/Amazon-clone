// crete a fn to get expected date
export let info = [];
export let qunatityOfCart = []; //{pic:"icon", name:"socks", price:"$29.00"}
function expectedDate(days){
    const today = new Date(); //object which has current date
    today.setDate(today.getDate()+days);
    return today.toDateString();

}
// find a way to insert the data into the object and fetch it via javascript

let Datahtml = ``;

info.forEach((item) =>{Datahtml  +=`
//loop through evety item in the cart
            <span class="orderReview"> Review your order </span>
            <div class="order-details">
                <div class="box-1">
                    <span class="date"> Delivery Date: Tuesday, June 21 </span>
                    <div class ="innerDetails">
                        <img src="${info[item].image}" class="icon">
                        <div class="innerDetails2">
                        <span class="title"> ${info[item].name} </span>
                        <span class="price"> $${info[item].price}</span>
                        
                        <span class="qty"> Quantity: 2
                             <button class="update"> Update</button>
                             <button class="update"> Delete</button>
                        </span>
                        </div>
                        <div class="deliveryDate">
                           <span class="del-option"> Choose a delivery option:</span>
                           <label class="radioBtns">
                            <input type="radio" name="option"> 
                            <div class="radio-text">
                                <span class="one"> Tuesday, June 21</span>
                                <span class="two"> FREE shipping </span>
                            </div>
                           </label>
                           <label class="radioBtns">
                            <input type="radio" name="option">
                            <div class="radio-text">
                                <span class="one"> Wednesday, June 15</span>
                                <span class="two"> $4.99- Shipping</span>
                            </div>
                           </label>
                           <label class="radioBtns">
                            <input type="radio" name="option">
                            <div class="radio-text">
                                <span class="one"> Monday, June 15</span>
                                <span class="two"> $9.99- Shipping</span>
                            </div>
                           </label>
                        </div>
                </div>
               
            </div>
             <div class="box-2">
                    <span class="summ"> Order Summary</span>
                    <div class="parent-box2">
                    <div class="box-2-data">
                        <span> Items (3): </span>
                        <span> $42.75 </span>
                    </div>
                    <div class="box-2-data">
                        <span> Shipping & Handling: </span>
                        <span> $4.99  <hr></span>
                        
                    </div>
                    <div class="box-2-data">
                        <span> Total Before Tax: </span>
                        <span> $47.74 </span>
                    </div>
                    <div class="box-2-data">
                        <span> Estimated tax(10%) </span>
                        <span> $4.77 </span>
                    </div>
                    <hr>
                    <div class="box-2-finalTotal">
                        <span class="totalText"> Total </span>
                        <span class="totalText"> $52.51 </span>
                    </div>
                    <button class="placeOrder"> Place your order</button>
                    </div>
                </div>

    

`;
document.querySelector(".js-content").innerHTML = Datahtml;
})

   
