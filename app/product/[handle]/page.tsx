'use client';

import { notFound } from 'next/navigation';
import { useCart } from 'components/cart/cart-context';

// Productos de ejemplo
const sampleProducts = {
  'laptop-gaming-pro': {
    id: '1',
    title: 'Laptop Gaming Pro',
    price: '$1,299.99',
    image: 'https://images.unsplash.com/photo-1603302576830-e6c31edf40f0?w=800&h=600&fit=crop',
    description: 'Laptop gaming de alto rendimiento con gráficos dedicados NVIDIA RTX 4070, procesador Intel Core i7-13700H, 16GB RAM DDR5, SSD 1TB NVMe. Perfecta para gaming y trabajo profesional.',
    features: [
      'Procesador Intel Core i7-13700H',
      'Gráficos NVIDIA RTX 4070 8GB',
      '16GB RAM DDR5',
      'SSD 1TB NVMe',
      'Pantalla 15.6" 144Hz',
      'Teclado RGB mecánico'
    ]
  },
  'smartphone-ultra': {
    id: '2',
    title: 'Smartphone Ultra',
    price: '$899.99',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=600&fit=crop',
    description: 'Smartphone con cámara profesional de 108MP, batería de 5000mAh, carga rápida de 100W y pantalla AMOLED de 6.7". Incluye procesador Snapdragon 8 Gen 2 y 256GB de almacenamiento.',
    features: [
      'Cámara principal 108MP',
      'Batería 5000mAh',
      'Carga rápida 100W',
      'Pantalla AMOLED 6.7"',
      'Procesador Snapdragon 8 Gen 2',
      '256GB almacenamiento'
    ]
  },
  'auriculares-wireless': {
    id: '3',
    title: 'Auriculares Wireless',
    price: '$199.99',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
    description: 'Auriculares inalámbricos con cancelación de ruido activa, batería de hasta 30 horas, conectividad Bluetooth 5.2 y calidad de sonido Hi-Res Audio certificada.',
    features: [
      'Cancelación de ruido activa',
      'Batería hasta 30 horas',
      'Bluetooth 5.2',
      'Hi-Res Audio',
      'Control táctil',
      'Carga inalámbrica'
    ]
  }
};

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const product = sampleProducts[handle as keyof typeof sampleProducts];

  if (!product) {
    return notFound();
  }

  return <ProductPageClient product={product} />;
}

function ProductPageClient({ product }: { product: any }) {
  const { dispatch } = useCart();

  const addToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        title: product.title,
        price: parseFloat(product.price.replace('$', '').replace(',', '')),
        image: product.image,
        quantity: 1
      }
    });
    
    alert(`¡${product.title} agregado al carrito!`);
  };

  const buyNow = () => {
    // Agregar al carrito y simular checkout inmediato
    addToCart();
    alert('¡Redirigiendo al checkout! En una aplicación real, aquí irías directamente a la página de pago.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Imagen del producto */}
            <div className="space-y-4">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>

            {/* Información del producto */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.title}
                </h1>
                <p className="text-2xl font-bold text-blue-600 mb-4">
                  {product.price}
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Características */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Características principales:
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botones de acción */}
              <div className="space-y-4">
                <button 
                  onClick={addToCart}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold"
                >
                  Agregar al carrito
                </button>
                <button 
                  onClick={buyNow}
                  className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors duration-200 font-semibold"
                >
                  Comprar ahora
                </button>
              </div>

              {/* Información adicional */}
              <div className="border-t pt-6">
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-semibold">Envío:</span> Gratis
                  </div>
                  <div>
                    <span className="font-semibold">Disponibilidad:</span> En stock
                  </div>
                  <div>
                    <span className="font-semibold">Garantía:</span> 2 años
                  </div>
                  <div>
                    <span className="font-semibold">Devoluciones:</span> 30 días
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
