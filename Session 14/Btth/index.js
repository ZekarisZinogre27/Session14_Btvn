const products = [

    { id: 1, name: "Bánh Chưng", price: 150000, img: "" },

    { id: 2, name: "Giò Lụa", price: 180000, img: "" },

    { id: 3, name: "Cành Đào", price: 500000, img: "" },

    { id: 4, name: "Mứt Tết", price: 120000, img: "" },

    { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "" },

    { id: 6, name: "Dưa Hấu", price: 60000, img: "" }

];
const cart = [
    { id: 1, name: "Bánh Chưng", price: 150000, img: "" },

    { id: 2, name: "Giò Lụa", price: 180000, img: "" },
];
const formatter = new
// tạo hàm để render dữ liệu
function renderProducts() {

    let str = "";
    for (let i = 0; i < products.length; i++) {
        str += `<div class="product-card">
                    <img src="${products[i].name}" alt="">
                    <h3>${products[i].name}</h3>
                    <p class="price">${products[i].name}</p>
                    <button class="btn-add" id="btn-add-${product.id}">Thêm vào giỏ</button>
                </div>`;
    }
    document.getElementById("product-list").innerHTML = str;
}
renderProducts();

function renderCart() {
    let str = "";
    for (let i = 0; i < cart.length; i++) {
        str += `<li>
                        <span class="cart-item-name">Bánh Chưng Tranh Khúc</span>
                        <span>SL: ${cart[i].quantity}</span>
                        <div>
                            <span class="cart-item-price">${formatter.format(cart[i].price)}</span>
                            <button class="btn-remove">X</button>
                        </div>
                    </li>`
    }
    document.getElementById("product-list").innerHTML = str
}
renderCart();

function addToCart() {
    console.log("thông tin sản phẩm khác", products[index]);
    let new_product= {...products[index], quantity:1};
    cart.push
}