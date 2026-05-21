let cart = [];

let products = [];
let currentProducts = [];
let news = [];
let ads = [];

const newCollection = [

    {
        name: "Каблучка Sakura",

        price: 4200,

        description:
        "Нова дизайнерська каблучка.",

        image:
        "img/ringnew.jpg"
    },

    {
        name: "Сережки Sakura",

        price: 3500,

        description:
        "Елегантні сережки нової колекції.",

        image:
        "img/earnew.jpg"
    },

    {
        name: "Браслет Sakura",

        price: 3900,

        description:
        "Вишуканий браслет із камінням.",

        image:
        "img/bracnew.jpg"
    }

];

function showNewCollection(){

    const container =
    document.querySelector(".new-collection");

    container.innerHTML = "";

    newCollection.forEach(product => {

        container.innerHTML += `

        <div class="card">

            <div class="new-label">
                NEW
            </div>

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="price">
                ${product.price} грн
            </div>

            <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}', this)">
    Купити
</button>

        </div>

        `;
    });

}

async function loadData(){

    const productsResponse = await fetch("/api/products");
    products = await productsResponse.json();

    currentProducts = products;

    showProducts(products);
    showChart("pie");

    const newsResponse = await fetch("/api/news");
    news = await newsResponse.json();

    showNews();

    const adsResponse = await fetch("/api/ads");
    ads = await adsResponse.json();

    showAdText();
}

loadData();

let sorted = false;

function showProducts(list){

    const productList =
    document.getElementById("productList");

    productList.innerHTML = "";

    list.forEach(product => {

        let isSilver =
        product.name.toLowerCase().includes("сріб");

        let newPrice =
        product.price * 0.8;

        productList.innerHTML += `

        <div class="card">

            ${isSilver ? `<div class="sale-label">Акція</div>` : ""}

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            ${
                isSilver
                ? `
                <div class="old-price">
                    ${product.price} грн
                </div>

                <div class="price">
                    ${newPrice} грн
                </div>
                `
                : `
                <div class="price">
                    ${product.price} грн
                </div>
                `
            }

            <button onclick="addToCart('${product.name}', ${isSilver ? newPrice : product.price}, '${product.image}', this)">
    Купити
</button>

        </div>

        `;
    });

}






showProducts(products);

function filterProducts(type){

    if(type === "all"){

        currentProducts = products;
        showProducts(products);
    }

    else{

        currentProducts =
        products.filter(product =>
            product.type === type
        );

        showProducts(currentProducts);
    }
}





function sortByPrice(){

    if(!sorted){

        currentProducts.sort((a,b) =>
            a.price - b.price
        );

        sorted = true;
    }

    else{

        currentProducts.sort((a,b) =>
            b.price - a.price
        );

        sorted = false;
    }

    showProducts(currentProducts);
}





document.getElementById("searchInput")
.addEventListener("input", function(){

    const text =
    this.value.toLowerCase();

    currentProducts =
    products.filter(product =>

        product.name.toLowerCase().includes(text)

        ||

        product.description.toLowerCase().includes(text)
    );

    showProducts(currentProducts);
});

function showNews(){

    const newsList = document.getElementById("newsList");

    newsList.innerHTML = "";

    news.forEach((item, index) => {

        newsList.innerHTML += `

        <div class="news-card" onclick="openNews(${index}, this)">

            <h3>${item.title}</h3>

            <span class="news-date">
                ${item.date} | ${item.time}
            </span>

            <p>${item.short}</p>

            <div class="news-full">
                ${item.full}
            </div>

        </div>

        `;
    });
}

function openNews(index, card){

    card.classList.toggle("active");
}

function toggleNews(button){

    const text =
    button.previousElementSibling;

    if(text.style.display === "block"){

        text.style.display = "none";

        button.innerText = "Розгорнути";
    }

    else{

        text.style.display = "block";

        button.innerText = "Згорнути";
    }
}

setTimeout(() => {

    if(localStorage.getItem("subscribe")
    !== "accepted"){

        document.getElementById("subscribeBox")
        .style.display = "block";
    }

}, 3000);

function acceptSubscribe(){

    localStorage.setItem(
        "subscribe",
        "accepted"
    );

    document.getElementById("subscribeBox")
    .style.display = "none";

    alert("Дякуємо за підписку!");
}

function closeSubscribe(){

    document.getElementById("subscribeBox")
    .style.display = "none";
}

 setTimeout(() => {

     document.getElementById("adModal")
     .style.display = "flex";

     let time = 5;

     const timer = setInterval(() => {

         time--;

         document.getElementById("timer")
         .innerText = time;

         if(time === 0){

             clearInterval(timer);

             const btn =
             document.getElementById("closeAd");

             btn.disabled = false;

             btn.style.background = "#b76e79";

             btn.style.cursor = "pointer";
         }

     },1000);

 },5000);

function closeAd(){

    document.getElementById("adModal")
    .style.display = "none";
}

window.addEventListener("scroll", function(){

    const btn =
    document.getElementById("toTop");

    if(window.scrollY >
    window.innerHeight * 0.66){

        btn.style.display = "block";
    }

    else{

        btn.style.display = "none";
    }

});

function scrollToTop(){

    window.scrollTo({

        top: 0,

        behavior: "smooth"
    });
}

function scrollToProducts(){

    document.getElementById("products")
    .scrollIntoView({

        behavior: "smooth"
    });
}

showNewCollection();

function addToCart(name, price, image, button){

    const existingItem = cart.find(item => item.name === name);

    if(existingItem){
        existingItem.quantity++;
    }
    else{
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    showCartCount();
    showCartItems();

    button.innerText = "Додано в кошик";
    button.style.background = "green";

    updateCharts();
}

function showCartCount(){

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    document.getElementById("cartCount").innerText = count;
}

function openCart(){

    document.getElementById("cartModal")
    .classList.add("open");

    showCartItems();
}

function closeCart(){

    document.getElementById("cartModal")
    .classList.remove("open");
}

function showCartItems(){

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;

    if(cart.length === 0){
        cartItems.innerHTML = "<p>Кошик порожній</p>";
    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>Ціна: ${item.price} грн</p>

                <p>Кількість: ${item.quantity}</p>

                <p>Вартість: ${itemTotal} грн</p>

                <div class="quantity-buttons">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

            </div>

            <button class="remove-btn" onclick="removeFromCart(${index})">
                Видалити
            </button>

        </div>

        `;
    });

    cartTotal.innerText = "Разом: " + total + " грн";
}

function changeQuantity(index, value){

    cart[index].quantity += value;

    if(cart[index].quantity <= 0){
        cart.splice(index, 1);
    }

    showCartCount();
    showCartItems();
    updateCharts();
}

function removeFromCart(index){

    cart.splice(index, 1);

    showCartCount();
    showCartItems();
    updateCharts();
}

function submitOrder(){

    const currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

    if(!currentUser){

        alert("Щоб відправити замовлення, спочатку увійдіть або зареєструйтесь.");

        closeCart();

        openAuth();

        return;
    }

    if(cart.length === 0){

        alert("Кошик порожній");

        return;
    }

    alert(
        "Замовлення успішно відправлено, " +
        currentUser.firstName +
        "!"
    );

    cart = [];

    showCartCount();

    showCartItems();

    closeCart();
}

let currentChart = null;

function showChart(type){

    const ctx =
    document.getElementById("productsChart");

    if(!ctx){
        return;
    }

    if(currentChart !== null){
        currentChart.destroy();
    }

    currentChart = new Chart(ctx, {

        type: type,

        data: {

            labels: currentProducts.map(product => product.name),

            datasets: [{

                label: "Популярність товарів",

                data: currentProducts.map(product => product.popularity),

                borderWidth: 2

            }]
        },

        options: {

            responsive: true,

            scales:

            type === "pie"

            ? {}

            :

            {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}


function toggleNewsPanel(){

    const panel =
    document.querySelector(".news-sidebar");

    const button =
    document.querySelector(".news-toggle");

    panel.classList.toggle("open");

    if(panel.classList.contains("open")){

        button.innerHTML = "❮";
    }

    else{

        button.innerHTML = "❯";
    }
}

let authMode = "login";

const adminUser = {
    firstName: "Admin",
    lastName: "User",
    phone: "admin",
    password: "admin123",
    role: "admin"
};

function openAuth(){

    document.getElementById("authModal").style.display = "flex";

    showAuthForm();
}

function closeAuth(){

    document.getElementById("authModal").style.display = "none";
}

function switchAuthMode(){

    if(authMode === "login"){
        authMode = "register";
    }
    else{
        authMode = "login";
    }

    showAuthForm();
}

function showAuthForm(){

    const title = document.getElementById("authTitle");
    const submitBtn = document.getElementById("authSubmitBtn");
    const switchBtn = document.getElementById("switchAuthBtn");
    const fields = document.querySelectorAll(".register-field");
    const message = document.getElementById("authMessage");

    message.innerText = "";

    if(authMode === "login"){

        title.innerText = "Авторизація";
        submitBtn.innerText = "Увійти";
        switchBtn.innerText = "Немає акаунта? Зареєструватись";

        fields.forEach(field => {
            field.style.display = "none";
        });
    }
    else{

        title.innerText = "Реєстрація";
        submitBtn.innerText = "Зареєструватись";
        switchBtn.innerText = "Вже є акаунт? Увійти";

        fields.forEach(field => {
            field.style.display = "block";
        });
    }
}

function submitAuth(){

    if(authMode === "login"){
        loginUser();
    }
    else{
        registerNewUser();
    }
}

function registerNewUser(){

    const firstName = document.getElementById("regFirstName").value.trim();
    const lastName = document.getElementById("regLastName").value.trim();
    const phone = document.getElementById("authPhone").value.trim();
    const password = document.getElementById("authPassword").value.trim();
    const repeatPassword = document.getElementById("regRepeatPassword").value.trim();
    const message = document.getElementById("authMessage");

    if(firstName === "" || lastName === "" || phone === "" || password === "" || repeatPassword === ""){
        message.innerText = "Заповніть всі поля";
        return;
    }

    if(password.length < 6){
        message.innerText = "Пароль має містити мінімум 6 символів";
        return;
    }

    if(password !== repeatPassword){
        message.innerText = "Паролі не збігаються";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(user => user.phone === phone);

    if(exists){
        message.innerText = "Користувач з таким номером вже існує";
        return;
    }

    const newUser = {
        firstName: firstName,
        lastName: lastName,
        phone: phone,
        password: password,
        role: "user"
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    message.style.color = "green";
    message.innerText = "Реєстрація успішна";

    setTimeout(() => {
        closeAuth();
        showUserProfile();
    }, 1000);
}

function loginUser(){

    const phone = document.getElementById("authPhone").value.trim();
    const password = document.getElementById("authPassword").value.trim();
    const message = document.getElementById("authMessage");

    message.style.color = "#e63946";

    if(phone === "" || password === ""){
        message.innerText = "Введіть номер телефону і пароль";
        return;
    }

    if(phone === adminUser.phone && password === adminUser.password){

        localStorage.setItem("currentUser", JSON.stringify(adminUser));

        message.style.color = "green";
        message.innerText = "Вхід адміністратора успішний";

        setTimeout(() => {
            closeAuth();
            showUserProfile();
        }, 1000);

        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(user =>
        user.phone === phone &&
        user.password === password
    );

    if(!user){
        message.innerText = "Невірний номер телефону або пароль";
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    message.style.color = "green";
    message.innerText = "Вхід успішний";

    setTimeout(() => {
        closeAuth();
        showUserProfile();
    }, 1000);
}

function showUserProfile(){

    const user = JSON.parse(localStorage.getItem("currentUser"));

    if(!user){
        return;
    }

    document.getElementById("profileBox").style.display = "block";

    document.getElementById("profileName").innerText =
    "Ім'я: " + user.firstName + " " + user.lastName;

    document.getElementById("profilePhone").innerText =
    "Телефон: " + user.phone;

    document.getElementById("loginBtn").innerText =
    user.role === "admin" ? "Адмін" : "Профіль";
}

function logoutUser(){

    localStorage.removeItem("currentUser");

    document.getElementById("profileBox").style.display = "none";

    document.getElementById("loginBtn").innerText = "Увійти";
}

showUserProfile();

function showAdText(){

    if(ads.length === 0){
        return;
    }

    document.getElementById("adText").innerText =
    ads[0].text;
}

setTimeout(() => {
    showChart("pie");
}, 500);