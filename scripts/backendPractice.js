const xhr = new XMLHttpRequest();
xhr.addEventListener('load',()=>{
    console.log(xhr.response);
})
xhr.open('GET',"https://supersimplebackend.dev"); // sets up the http request
xhr.send(); // sends the http request