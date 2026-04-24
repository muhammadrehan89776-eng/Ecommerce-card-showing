let allProducts = [];

async function data() {
    let res = await fetch('https://dummyjson.com/products');
    let { products } = await res.json();
    allProducts = products;
    console.log(products);
    product(products);
}

data();

function searchProduct() {
    const value = document.getElementById("input").value.toLowerCase();

    if (value === "") {
        product(allProducts);
        return;
    }

    const filtered = allProducts.filter((item) => {
        return item.title.toLowerCase().includes(value);
    });

    product(filtered);
}

const product = (products) => {
    let container = document.getElementById('container');
    container.innerHTML = '';

    products.map((item) => {
        const { thumbnail, price, rating, description, title, id } = item
        container.innerHTML += `
        <div class="card">
            <img src="${thumbnail}">

            <h2>${title}</h2>

            <p class="price">$${price}</p>

            <p class="rating">⭐ ${rating}</p>

            <p class="desc">${description}</p>

            <button onclick = "buyProduct(${id})">Buy Now</button>
        </div>
        `;
    });
};

const buyProduct = (id) => {
    console.log(`Product with id ${id} has been added to your cart!`);
    window.location.href = `singleProduct.html?id=${id}`;
}