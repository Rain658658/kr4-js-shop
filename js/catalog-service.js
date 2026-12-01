import { getProducts } from './products.js';
import { addToCart } from './cart.js';

const productsList = getProducts(); 

const newProductCard = (product) => {
    const li = document.createElement('li');
    li.classList.add('product-card');
    li.dataset.id = product.article;
    
    const image = document.createElement('img');
    image.classList.add('product-card-image');
    image.src = product.imageSrc;
    image.alt = product.name;
    image.loading = 'lazy';
    
    const title = document.createElement('strong');
    title.classList.add('product-card__title');
    title.textContent = product.name;

    const category = document.createElement('span');
    category.classList.add('product-card__category');
    category.textContent = product.category || 'Без категории';
    
    const desc = document.createElement('span');
    desc.classList.add('product-card__description');
    desc.textContent = product.description;
    
    const price = document.createElement('span');
    price.classList.add('product-card__price');
    price.textContent = `${product.price} руб.`;
    price.style.display = 'block'; 
    
    const lookBtn = document.createElement('button');
    lookBtn.className = "button look-product__button";
    lookBtn.textContent = "Подробнее";
    lookBtn.addEventListener('click', () => {
        window.location.href = `product.html?id=${product.article}`; 
    });
    
    const orderBtn = document.createElement('button');
    orderBtn.className = "button product-card__button";
    orderBtn.textContent = product.isAvailable ? "Заказать" : "Нет в наличии";
    orderBtn.disabled = !product.isAvailable;

    orderBtn.addEventListener('click', () => {
        addToCart(product);
        orderBtn.textContent = "Добавлено!";
        setTimeout(() => {
            orderBtn.textContent = product.isAvailable ? "Заказать" : "Нет в наличии";
        }, 1000);
    });
    
    const buttonContainer = document.createElement('div');
    buttonContainer.className = "product-card-button-container";
    buttonContainer.appendChild(lookBtn);
    buttonContainer.appendChild(orderBtn);

    li.appendChild(image);
    li.appendChild(title);
    if (category.textContent !== '') {
        li.appendChild(category);
    }
    li.appendChild(desc);
    li.appendChild(price);
    li.appendChild(buttonContainer);

    return li;
};

export const viewProducts = (filteredList) => {
    const listContainer = document.getElementById('product-list');
    if (!listContainer) return;
    
    listContainer.innerHTML = ''; 

    if (filteredList.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.textContent = 'По вашему запросу ничего не найдено.';
        emptyMsg.className = 'empty-message';
        emptyMsg.style.gridColumn = '1 / -1'; 
        listContainer.appendChild(emptyMsg);
        return;
    }

    const fragment = document.createDocumentFragment();
    filteredList.forEach((product) => fragment.appendChild(newProductCard(product)));
    listContainer.appendChild(fragment);
};

export const initCatalog = () => {
    const searchInput = document.getElementById('search-input');
    const categorySelect = document.getElementById('filter-category');
    const sortSelect = document.getElementById('sort-select');
    const countOutput = document.getElementById('found-count');

    if (!document.getElementById('product-list')) return;

    const updateCatalog = () => {
        let filtered = [...productsList]; 

        if (searchInput && searchInput.value) {
            const query = searchInput.value.toLowerCase();
            filtered = filtered.filter(p => p.name.toLowerCase().includes(query));
        }

        if (categorySelect && categorySelect.value !== 'all') {
            if (categorySelect.value === 'none') {
                filtered = filtered.filter(p => p.category === '');
            } else {
                filtered = filtered.filter(p => p.category === categorySelect.value);
            }
        }

        if (sortSelect) {
            if (sortSelect.value === 'price-asc') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortSelect.value === 'price-desc') {
                filtered.sort((a, b) => b.price - a.price);
            } else if (sortSelect.value === 'title') {
                filtered.sort((a, b) => a.name.localeCompare(b.name));
            }
        }

        if (countOutput) {
            countOutput.textContent = `Найдено товаров: ${filtered.length}`;
        }

        viewProducts(filtered);
    };

    if (searchInput) searchInput.addEventListener('input', updateCatalog);
    if (categorySelect) categorySelect.addEventListener('change', updateCatalog);
    if (sortSelect) sortSelect.addEventListener('change', updateCatalog);

    updateCatalog();
};

export const findThreeHits = () => {
    const listContainer = document.getElementById('hit-list');
    if (!listContainer) return;
    const fragment = document.createDocumentFragment();
    const hitProducts = productsList.filter(product => product.category === "Хит").slice(0, 3);
    hitProducts.forEach((product) => fragment.appendChild(newProductCard(product)));
    listContainer.appendChild(fragment);
};