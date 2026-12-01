export const getCart = () => JSON.parse(localStorage.getItem('cart')) || [];

export const saveCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
};

export const addToCart = (product) => {
    const cart = getCart();
    const existing = cart.find(item => item.article === product.article);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart(cart);
};

export const updateCartCounter = () => {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const counter = document.getElementById('cart-counter');
    if (counter) counter.textContent = totalCount;
};


export const removeFromCart = (article) => {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.article !== article);
    saveCart(updatedCart);
    renderCartPage(); 
};

export const renderCartPage = () => {
    const cartList = document.getElementById('cart-list');
    if (!cartList) return; 

    const cart = getCart();
    cartList.innerHTML = ''; 

    const emptyMsg = document.getElementById('cart-empty');
    const summaryBlock = document.getElementById('cart-summary');

    if (cart.length === 0) {
        if (emptyMsg) emptyMsg.style.display = 'block';
        if (summaryBlock) summaryBlock.style.display = 'none';
        return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    if (summaryBlock) summaryBlock.style.display = 'block';

    const fragment = document.createDocumentFragment();

        cart.forEach(item => {
        const li = document.createElement('li');
        li.classList.add('product-card');

        const img = document.createElement('img');
        img.src = item.imageSrc;
        img.alt = item.name;
        img.className = "cart-item-image";


        const title = document.createElement('strong');
        title.classList.add('product-card__title');
        title.textContent = item.name;

        const price = document.createElement('span');
        price.classList.add('product-card__price');
        price.textContent = `${item.price} руб. x ${item.quantity} шт.`;

        const removeBtn = document.createElement('button');
        removeBtn.className = "button button--danger";
        removeBtn.textContent = "Удалить";
        removeBtn.style.marginTop = "auto"; 
        removeBtn.addEventListener('click', () => removeFromCart(item.article));

        li.appendChild(img);
        li.appendChild(title);
        li.appendChild(price);
        li.appendChild(removeBtn);
        fragment.appendChild(li);
    });

    cartList.appendChild(fragment);

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').textContent = total.toLocaleString('ru-RU');
};