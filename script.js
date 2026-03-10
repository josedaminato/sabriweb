// Navegación móvil
document.querySelector('.menu-toggle')?.addEventListener('click', () => {
    document.querySelector('.nav').classList.toggle('open');
});

// Cargar cursos destacados en homepage
function loadFeaturedCourses() {
    const container = document.getElementById('featured-courses');
    if (!container) return;

    FEATURED_PRODUCTS.forEach(product => {
        const card = document.createElement('article');
        card.className = 'course-card';
        card.innerHTML = `
            <a href="producto.html?id=${product.id}">
                <div class="course-card-image">
                    ${product.image ? `<img src="${product.image}" alt="${product.title}">` : '📚'}
                </div>
                <div class="course-card-content">
                    <h3>${product.title}</h3>
                    <span class="price">${product.priceDisplay}</span>
                    <span class="btn btn-primary btn-small">Ver detalles</span>
                </div>
            </a>
        `;
        card.querySelector('a').style.textDecoration = 'none';
        card.querySelector('a').style.color = 'inherit';
        container.appendChild(card);
    });
}

// Cargar productos en tienda
function loadProducts() {
    const container = document.getElementById('products-grid');
    if (!container) return;

    PRODUCTS.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
            <a href="producto.html?id=${product.id}">
                <div class="product-card-image">
                    ${product.image ? `<img src="${product.image}" alt="${product.title}">` : '📄'}
                </div>
                <div class="product-card-content">
                    <h3>${product.title}</h3>
                    <span class="price">${product.priceDisplay}</span>
                    <span class="btn btn-primary btn-small">Comprar</span>
                </div>
            </a>
        `;
        card.querySelector('a').style.textDecoration = 'none';
        card.querySelector('a').style.color = 'inherit';
        container.appendChild(card);
    });
}

// Cargar detalle de producto y botones de pago
function loadProductDetail() {
    const container = document.getElementById('product-detail');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id) {
        window.location.href = 'tienda.html';
        return;
    }

    const product = PRODUCTS.find(p => p.id === id);
    if (!product) {
        window.location.href = 'tienda.html';
        return;
    }

    const hasPaymentLinks = product.mercadopago || product.paypal;

    container.innerHTML = `
        <div class="product-detail-image">
            ${product.image ? `<img src="${product.image}" alt="${product.title}">` : '<div style="height:300px;display:flex;align-items:center;justify-content:center;font-size:4rem;">📄</div>'}
        </div>
        <div class="product-detail-info">
            <h1>${product.title}</h1>
            <p>${product.description}</p>
            <span class="price">${product.priceDisplay}</span>
            
            <div class="payment-methods">
                <h3>Formas de pago</h3>
                <div class="payment-buttons">
                    ${product.mercadopago ? `
                        <a href="${product.mercadopago}" target="_blank" rel="noopener" class="payment-btn payment-btn-mercadopago">
                            Pagar con Mercado Pago
                        </a>
                    ` : `
                        <div class="payment-btn payment-btn-mercadopago" style="opacity:0.6; cursor:not-allowed;">
                            Mercado Pago (configurar en products.js)
                        </div>
                    `}
                    ${product.paypal ? `
                        <a href="${product.paypal}" target="_blank" rel="noopener" class="payment-btn payment-btn-paypal">
                            Pagar con PayPal
                        </a>
                    ` : `
                        <div class="payment-btn payment-btn-paypal" style="opacity:0.6; cursor:not-allowed;">
                            PayPal (configurar en products.js)
                        </div>
                    `}
                </div>
                ${!hasPaymentLinks ? `
                    <p style="margin-top:1rem; font-size:0.9rem; color:var(--negro-suave); opacity:0.8;">
                        Para activar los pagos, edita el archivo <strong>products.js</strong> y agrega tus enlaces de Mercado Pago y PayPal para cada producto.
                    </p>
                ` : ''}
            </div>
        </div>
    `;

    document.title = `${product.title} - Mejora tu estudio`;
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedCourses();
    loadProducts();
    loadProductDetail();

    // Volver arriba
    document.querySelector('.back-top')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
