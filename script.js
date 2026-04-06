
let cart = JSON.parse(localStorage.getItem("autoPrimeCart")) || [];

// Функция для сохранения данных (чтобы не дублировать код)
const saveToLocalStorage = () => {
    localStorage.setItem("autoPrimeCart", JSON.stringify(cart));
};

const filterProducts = (selectedCategory) => {
    const products = document.querySelectorAll(".product")
    products.forEach(product => {
        const productCategory = product.dataset.category
        if (selectedCategory == "all" || productCategory === selectedCategory) {
            product.style.display = "block"
        } else {
            product.style.display = "none"
        }
    })
}

const renderCart = () => {
    const cartList = document.querySelector("#cart-items")
    const totalElement = document.querySelector("#total-price")
    
    // Проверка на случай, если элементов нет на текущей странице (например, на главной)
    if (!cartList || !totalElement) return;

    cartList.innerHTML = ""
    let total = 0
    cart.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} — ${item.price} рублей`
        cartList.appendChild(li);
        total += item.price
    })

    totalElement.textContent = "Итого: " + total + " рублей"
}

const AddButtons = document.querySelectorAll(".add-to-cart")
AddButtons.forEach(button => {
    button.addEventListener("click", () => {
        const productCard = button.closest(".product")
        const product = {
            name: productCard.dataset.name,
            price: Number(productCard.dataset.price)
        }
        cart.push(product)
        
        saveToLocalStorage(); 
        renderCart()
    })
})

const checkoutBtn = document.querySelector("#checkout-btn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Ваша корзина пуста! Выберите автомобиль в каталоге.");
        } else {
            alert("Поздравляем с покупкой! Наш менеджер свяжется с вами.");
            cart = []; 
            saveToLocalStorage();
            renderCart(); 
        }
    });
}

const clearBtn = document.querySelector("#clear-cart-btn");
if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        cart = [];
        saveToLocalStorage(); 
        renderCart();
    });
}


renderCart();