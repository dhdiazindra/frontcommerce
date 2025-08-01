import AddToCartButton from 'components/add-to-cart-button';
import Link from 'next/link';

export const metadata = {
  description: 'High-performance ecommerce store built with Next.js, Vercel, and Shopify.',
  openGraph: {
    type: 'website'
  }
};

// Productos de ejemplo
const sampleProducts = [
  {
    id: '1',
    handle: 'laptop-gaming-pro',
    title: 'Laptop Gaming Pro',
    price: '$1,299.99',
    image: 'https://images.unsplash.com/photo-1603302576830-e6c31edf40f0?w=400&h=300&fit=crop',
    description: 'Laptop gaming de alto rendimiento con gráficos dedicados'
  },
  {
    id: '2',
    handle: 'smartphone-ultra',
    title: 'Smartphone Ultra',
    price: '$899.99',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
    description: 'Smartphone con cámara profesional y batería de larga duración'
  },
  {
    id: '3',
    handle: 'auriculares-wireless',
    title: 'Auriculares Wireless',
    price: '$199.99',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    description: 'Auriculares inalámbricos con cancelación de ruido activa'
  },
  {
    id: '4',
    title: 'Smartwatch Sport',
    price: '$299.99',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    description: 'Reloj inteligente con GPS y monitoreo de actividad física'
  },
  {
    id: '5',
    title: 'Tablet Pro',
    price: '$599.99',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop',
    description: 'Tablet profesional para trabajo y entretenimiento'
  },
  {
    id: '6',
    title: 'Cámara DSLR',
    price: '$799.99',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop',
    description: 'Cámara réflex digital con lente intercambiable'
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🛍️ E-commerce Store
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Tu tienda online construida con Next.js
          </p>
        </div>

        {/* Productos de ejemplo */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            🎯 Productos de Ejemplo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-w-1 aspect-h-1 w-full">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">
                      {product.price}
                    </span>
                    <div className="flex space-x-2">
                      {product.handle ? (
                        <Link
                          href={`/product/${product.handle}`}
                          className="bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm"
                        >
                          Ver detalles
                        </Link>
                      ) : null}
                      <AddToCartButton product={product} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Información adicional */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🚀 Características del MVP
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">✅ Funcionalidades</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Página de inicio responsive</li>
                <li>• Catálogo de productos de ejemplo</li>
                <li>• Páginas de productos individuales</li>
                <li>• Carrito de compras funcional</li>
                <li>• Simulación de checkout</li>
                <li>• Diseño moderno con Tailwind CSS</li>
                <li>• Navegación funcional</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">🔧 Tecnologías</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Next.js 15 con Turbopack</li>
                <li>• TypeScript</li>
                <li>• Tailwind CSS</li>
                <li>• React 19</li>
                <li>• Headless UI</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
