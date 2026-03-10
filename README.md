# Mejora tu estudio - Sitio web

Sitio web para la plataforma educativa "Mejora tu estudio" de Sabrina Brown. Incluye tienda con integración de pagos por **Mercado Pago** y **PayPal**.

## Estructura del sitio

- **Inicio** – Página principal con cursos destacados
- **Cursos** – Catálogo de cursos
- **Guías** – Guías de estudio
- **Recursos** – Planillas y packs
- **Blog** – Artículos y consejos
- **Tienda** – Todos los productos con opción de compra
- **Sobre mí** – Perfil de Sabrina Brown

## Cómo activar los pagos

Los productos se configuran en el archivo `products.js`. Para que los botones de pago funcionen, debes agregar los enlaces de Mercado Pago y PayPal a cada producto.

### Mercado Pago (Mercado Libre)

1. Entrá a [Mercado Pago](https://www.mercadopago.com.ar)
2. Ir a **Tu negocio** → **Links de pago**
3. Creá un link de pago para cada producto (PDF, curso, guía)
4. Configurá el precio y la descripción
5. Copiá la URL del link y pegala en `products.js` en el campo `mercadopago` del producto correspondiente

### PayPal

1. Entrá a [PayPal](https://www.paypal.com)
2. Ir a **Herramientas** → **Enlaces de pago** (o Payment Links)
3. Creá un enlace "Comprar ahora" para cada producto
4. Configurá el precio y el nombre del artículo
5. Copiá la URL y pegala en `products.js` en el campo `paypal` del producto

### Ejemplo en products.js

```javascript
{
    id: 'metodo-mejora',
    title: 'Curso Método Mejora tu estudio',
    price: 15000,
    mercadopago: 'https://mpago.la/xxxxx',  // Tu link de Mercado Pago
    paypal: 'https://www.paypal.com/xxxxx'   // Tu link de PayPal
}
```

## Cómo ver el sitio

1. Abrí la carpeta del proyecto
2. Hacé doble clic en `index.html` para abrirlo en el navegador
3. O usá un servidor local (por ejemplo, con la extensión "Live Server" de VS Code)

## Personalización

- **Productos**: Editá `products.js` para agregar, quitar o modificar productos
- **Colores**: La paleta de marca está en `styles.css` (variables CSS al inicio)
- **Redes sociales**: Actualizá los enlaces en el footer de cada página
