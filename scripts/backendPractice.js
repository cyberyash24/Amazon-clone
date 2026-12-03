const xhr = new XMLHttpRequest(); // create a new XMLHttpRequest object
xhr.addEventListener("load",()=>{
    console.log(xhr.response);
})
xhr.open('GET','https://supersimplebackend.dev/products/first'); // set the request method and URL
xhr.send()//sends the request to the server