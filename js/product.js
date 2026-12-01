import { getProducts } from './products.js';
import { addToCart } from './cart.js';

export const initProductPage = () => {
    const productContainer = document.getElementById('product-container');
    if (!productContainer) return; 

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    const productsList = getProducts();
    
    const product = productsList.find(p => p.article === productId) || productsList[0];

    if (!product) {
        productContainer.textContent = 'Товар не найден.';
        return;
    }

    document.title = `${product.name} — Учебный интернет-магазин`;

    productContainer.innerHTML = '';

    const img = document.createElement('img');
    img.className = 'product-detail__image';
    img.src = product.imageSrc;
    img.alt = product.name;
    img.width = 640;
    img.height = 480;
    img.loading = 'lazy';

    const infoDiv = document.createElement('div');
    infoDiv.className = 'product-detail__info';

    const title = document.createElement('h1');
    title.textContent = product.name;

    const price = document.createElement('p');
    price.className = 'product-detail__price';
    price.textContent = `${product.price.toLocaleString('ru-RU')} ₽`;

    const desc = document.createElement('p');
    desc.textContent = product.description;

    const status = document.createElement('p');
    status.textContent = product.isAvailable ? '✓ В наличии' : '✗ Нет в наличии';
    status.style.color = product.isAvailable ? 'var(--color-success)' : 'var(--color-danger)';
    status.style.fontWeight = 'bold';

    const addBtn = document.createElement('button');
    addBtn.className = 'button button--primary';
    addBtn.textContent = product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии';
    addBtn.disabled = !product.isAvailable;
    addBtn.style.marginTop = '20px';
    
    addBtn.addEventListener('click', () => {
        addToCart(product);
        addBtn.textContent = 'Добавлено в корзину!';
        setTimeout(() => {
            addBtn.textContent = 'Добавить в корзину';
        }, 2000);
    });

    infoDiv.appendChild(title);
    infoDiv.appendChild(price);
    infoDiv.appendChild(status);
    infoDiv.appendChild(desc);
    infoDiv.appendChild(addBtn);

    productContainer.appendChild(img);
    productContainer.appendChild(infoDiv);

    const specCategory = document.getElementById('product-spec-category');
    const specArticle = document.getElementById('product-spec-article');
    
    if (specCategory) specCategory.textContent = product.category || 'Без категории';
    if (specArticle) specArticle.textContent = product.article;
};