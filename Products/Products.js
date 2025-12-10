let productContainer = document.getElementById("productContainer");

async function getData()
{
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();
    console.log(data);
    displayData(data);
}

getData();


function displayData(data)
{
    for(let p of data)
    {

    let card = document.createElement("div")
    card.classList.add("productCard");
   
    card.innerHTML = `<img src="${p.image}" alt="${p.title}">
    <h3>${p.title} | ${p.category}</h3>
    <p>${p.description}</p>
    <span>Price : ${p.price}</span>`

    let btn = document.createElement("button");
    btn.innerText = "Add to Cart";
    card.appendChild(btn);

    productContainer.appendChild(card);
    }
}