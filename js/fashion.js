const products = [
  {name:"Men Smart Casual Shirt", category:"men", type:"Shirt",image:"categories/Fashion/Screenshot 2026-04-04 031023.png"},
  {name:"Black Jeans", category:"men", type:"Jeans",image:"categories/Fashion/black jeans.png"},
  {name:"Shirt Collar Cuffed Sleeves Wrap Top", category:"women", type:"Tops",image:"categories/Fashion/Screenshot 2026-04-04 032602.png"},
  {name:"Fit Jeans", category:"women", type:"Jeans",image:"categories/Fashion/women black.png"}
];

let currentCategory = null;
let currentType = "all";
function displayProducts(){
  const container = document.getElementById("products-container");
  if (currentCategory === null) {
    container.innerHTML="";
    return;
  }
  container.innerHTML = "";

  let filtered = products.filter(p => {
    return (!currentCategory || p.category === currentCategory) &&
           (currentType === "all" || p.type === currentType);
  });

  filtered.forEach(p=>{
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${p.image}" class="product-img>
      <h3>${p.name}</h3>
      <p>₹799</p>
      <button>Add to cart</button>
    `;
    container.appendChild(div);
  });
}
function filterCategory(category){
  currentCategory = category;
  currentType = "all";

  const menFilters = document.getElementById("men-filters");
  const womenFilters = document.getElementById("women-filters");
  const filtersBox = document.querySelector(".filters");

  // show main filter container
  if(filtersBox) filtersBox.style.display = "flex";

  // hide both safely
  if(menFilters) menFilters.style.display = "none";
  if(womenFilters) womenFilters.style.display = "none";

  // show selected
  if(category === "men" && menFilters){
    menFilters.style.display = "flex";
  }
  else if(category === "women" && womenFilters){
    womenFilters.style.display = "flex";
  }

  displayProducts();
}
function filterType(type){
  if(!currentCategory) {
    alert("select men or women")
    return;
  }
  currentType = type;
  displayProducts();
}
