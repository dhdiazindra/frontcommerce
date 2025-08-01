'use client';

import { useCart } from 'components/cart/cart-context';

export default function AddToCartButton({ product }: { product: any }) {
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
    
    // Mostrar notificación
    alert(`¡${product.title} agregado al carrito!`);
  };

  return (
    <button 
      onClick={addToCart}
      className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm"
    >
      Agregar al carrito
    </button>
  );
} 