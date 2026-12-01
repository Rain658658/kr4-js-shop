import { getProducts } from "./products.js";
import { initCatalog, findThreeHits } from "./catalog-service.js";
import { initValidation } from "./validation.js";
import { updateCartCounter, renderCartPage } from "./cart.js";
import { initProductPage } from "./product.js"; 

document.addEventListener('DOMContentLoaded', () => {
    const productsList = getProducts();

    findThreeHits(productsList);
    initCatalog();
    initValidation();
    updateCartCounter();
    renderCartPage();
    
    initProductPage(); 
});