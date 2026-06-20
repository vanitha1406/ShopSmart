const products = [
{
name:"Laptop",
category:"Electronics",
price:50000,
rating:4.8,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
},

{
name:"Smartphone",
category:"Electronics",
price:25000,
rating:4.7,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
},

{
name:"Smart Watch",
category:"Electronics",
price:5000,
rating:4.5,
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
},

{
name:"Headphones",
category:"Accessories",
price:2000,
rating:4.3,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
},

{
name:"Keyboard",
category:"Accessories",
price:1500,
rating:4.2,
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600"
},

{
name:"Mouse",
category:"Accessories",
price:800,
rating:4.1,
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
},

{
name:"Gaming Console",
category:"Gaming",
price:35000,
rating:4.9,
image:"https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600"
},

{
name:"Camera",
category:"Electronics",
price:22000,
rating:4.6,
image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
},

{
name:"Bluetooth Speaker",
category:"Electronics",
price:3000,
rating:4.4,
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600"
},

{
name:"Tablet",
category:"Electronics",
price:18000,
rating:4.6,
image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600"
},

{
name:"Webcam",
category:"Accessories",
price:2500,
rating:4.2,
image:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600"
},

{
name:"USB Hub",
category:"Accessories",
price:1200,
rating:4.1,
image:"https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600"
},

{
name:"Gaming Mouse",
category:"Gaming",
price:2200,
rating:4.7,
image:"https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600"
},

{
name:"Gaming Keyboard",
category:"Gaming",
price:3500,
rating:4.8,
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600"
},

{
name:"Monitor",
category:"Electronics",
price:15000,
rating:4.6,
image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600"
},

{
name:"External SSD",
category:"Electronics",
price:6500,
rating:4.7,
image:"https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600"
}

];

const container =
document.getElementById("productContainer");

const categoryFilter =
document.getElementById("categoryFilter");

const sortOption =
document.getElementById("sortOption");

const searchInput =
document.getElementById("searchInput");

const productCount =
document.getElementById("productCount");

function displayProducts(items){

container.innerHTML = "";

productCount.innerText =
`Total Products: ${items.length}`;

items.forEach(product=>{

container.innerHTML += `
<div class="card"
onclick="openModal(
'${product.name}',
${product.price},
${product.rating},
'${product.category}',
'${product.image}'
)">

<img src="${product.image}" alt="${product.name}">

<div class="card-content">

<h3>${product.name}</h3>

<p class="price">₹${product.price}</p>

<p class="rating">⭐ ${product.rating}</p>

<span class="category">
${product.category}
</span>

</div>

</div>
`;

});

}

function filterAndSort(){

let filteredProducts = [...products];

const category =
categoryFilter.value;

const sort =
sortOption.value;

const search =
searchInput.value.toLowerCase();

if(category !== "All"){

filteredProducts =
filteredProducts.filter(product =>
product.category === category
);

}

if(search){

filteredProducts =
filteredProducts.filter(product =>
product.name.toLowerCase()
.includes(search)
);

}

if(sort === "low-high"){

filteredProducts.sort(
(a,b)=>a.price-b.price
);

}

if(sort === "high-low"){

filteredProducts.sort(
(a,b)=>b.price-a.price
);

}

if(sort === "rating"){

filteredProducts.sort(
(a,b)=>b.rating-a.rating
);

}

displayProducts(filteredProducts);

}

categoryFilter
.addEventListener(
"change",
filterAndSort
);

sortOption
.addEventListener(
"change",
filterAndSort
);

searchInput
.addEventListener(
"input",
filterAndSort
);

displayProducts(products);
const modal =
document.getElementById("modal");

function openModal(
name,
price,
rating,
category,
image
){

document.getElementById("modalImage").src =
image;

document.getElementById("modalName").innerText =
name;

document.getElementById("modalPrice").innerText =
`Price: ₹${price}`;

document.getElementById("modalRating").innerText =
`Rating: ⭐ ${rating}`;

document.getElementById("modalCategory").innerText =
`Category: ${category}`;

modal.style.display = "flex";

}

document
.getElementById("closeModal")
.addEventListener("click",()=>{

modal.style.display = "none";

});

window.addEventListener("click",(e)=>{

if(e.target === modal){

modal.style.display = "none";

}

});