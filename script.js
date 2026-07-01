//login
let loggedin = localStorage.getItem("isLoggedIn");
if (loggedin !== "true") {
    window.location.href = "login.html";
}
//add to cart
const addbtn = document.querySelector(".addBtn");
addbtn.addEventListener("click",()=> {
    const name = document.querySelector("h4").innerText;
    const price = document.querySelector(".price1").innerText;
    const image = document.querySelector(".product-img").src;

    const product = {
        name:name,
        price:price,
        image:image

    };
    let cart = localStorage.getItem("cart");
    if (cart) {
        cart = JSON.parse(cart);
    } else {
        cart = [];
    }
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Item added to cart");
});
// image slider

    let currentIndex = 0;
    let img = document.getElementById("productimg");
    function nextImg() {
        currentIndex++;
        if (currentIndex >= images.length) {
            currentIndex = 0;
        }
        img.src = images[currentIndex];
    }
    function prevImg() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = images.length-1;
        }
        img.src = images[currentIndex];
    }


//electronics



//fq


