const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];

const productList = document.getElementById("product-list");
const form = document.getElementById("product-form");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");

function formatPrice(price) {
    return Number(price).toLocaleString() + " VND";
}

function renderProduct(product) {
    const li = document.createElement("li");
    li.className = "product-item";
    li.dataset.id = product.id;

    li.innerHTML = `
            <span class="product-name">${product.name}</span> - 
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="edit-price-btn">Sửa giá</button>
            <button class="delete-btn">Xóa</button>
        `;

    productList.appendChild(li);
}

products.forEach(renderProduct);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const price = priceInput.value.trim();

    if (!name || !price) return;

    const newProduct = {
        id: products.length + 1,
        name: name,
        price: Number(price),
    };

    products.push(newProduct);
    renderProduct(newProduct);

    nameInput.value = "";
    priceInput.value = "";
});

productList.addEventListener("click", function (e) {
    const li = e.target.closest("li");
    if (!li) return;

    if (e.target.classList.contains("delete-btn")) {
        const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");
        if (confirmDelete) {
            li.remove();
        }
    }

    if (e.target.classList.contains("edit-price-btn")) {
        const newPrice = prompt("Nhập giá mới (VND):");

        if (newPrice !== null && newPrice.trim() !== "" && !isNaN(newPrice)) {
            const priceSpan = li.querySelector(".product-price");
            priceSpan.textContent = formatPrice(newPrice);
        }
    }
});