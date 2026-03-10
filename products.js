/**
 * Catálogo de productos - Mejora tu estudio
 * 
 * Para activar los pagos, debes configurar los enlaces:
 * - mercadopago: Crea un "Link de pago" en tu cuenta Mercado Pago y pega la URL aquí
 * - paypal: Crea un "Payment Link" o "Buy Now" en PayPal y pega la URL aquí
 * 
 * Cómo obtener los enlaces:
 * Mercado Pago: https://www.mercadopago.com.ar → Tu negocio → Links de pago
 * PayPal: https://www.paypal.com → Herramientas → Enlaces de pago
 */

const PRODUCTS = [
    {
        id: 'metodo-mejora',
        title: 'Curso Método Mejora tu estudio',
        description: 'Conocé qué pasa en tu mente al estudiar y cómo podés aprovecharlo mejor.',
        price: 15000,
        priceDisplay: 'A partir de $15.000',
        category: 'curso',
        image: 'WhatsApp Image 2026-03-06 at 08.44.52.jpeg',
        mercadopago: '', // Agregar link de Mercado Pago aquí
        paypal: ''       // Agregar link de PayPal aquí
    },
    {
        id: 'parciales-finales',
        title: 'Parciales, Finales y Tesina sin colapsar',
        description: 'Planificación real para motivarte, estudiar mejor y sostener tus rutinas en equilibrio.',
        price: 45000,
        priceDisplay: 'A partir de $45.000',
        category: 'curso',
        image: 'WhatsApp Image 2026-03-06 at 08.44.52 (1).jpeg',
        mercadopago: '',
        paypal: ''
    },
    {
        id: 'vida-real',
        title: 'Estudiar en la vida real',
        description: 'Guía completa para planificar, estudiar y afrontar los exámenes sin tanto estrés.',
        price: 40000,
        priceDisplay: 'A partir de $40.000',
        category: 'guia',
        image: 'WhatsApp Image 2026-03-06 at 08.44.52 (2).jpeg',
        mercadopago: '',
        paypal: ''
    },
    {
        id: 'guia-organiza-tiempos',
        title: 'Guía Organizá tus tiempos de estudio',
        description: 'Planificación real para estudiar mientras cuidás a tus hijos y mantenés un equilibrio.',
        price: 15000,
        priceDisplay: 'Desde $15.000',
        category: 'guia',
        image: 'WhatsApp Image 2026-03-06 at 08.44.51.jpeg',
        mercadopago: '',
        paypal: ''
    },
    {
        id: 'planillas-organizacion',
        title: 'Pack Planillas de organización',
        description: 'Planillas editables y exportables para organizar tu estudio.',
        price: 15000,
        priceDisplay: 'Desde $15.000',
        category: 'planilla',
        image: 'WhatsApp Image 2026-03-06 at 08.44.51 (1).jpeg',
        mercadopago: '',
        paypal: ''
    },
    {
        id: 'examenes-trabajos',
        title: 'Exámenes y trabajos finales',
        description: 'Recursos para planificar y afrontar parciales, finales y tesina.',
        price: 45000,
        priceDisplay: 'Desde $45.000',
        category: 'curso',
        image: 'WhatsApp Image 2026-03-06 at 08.44.51 (2).jpeg',
        mercadopago: '',
        paypal: ''
    }
];

// Productos destacados para la homepage (primeros 3)
const FEATURED_PRODUCTS = PRODUCTS.slice(0, 3);
