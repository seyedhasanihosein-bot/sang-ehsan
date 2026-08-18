import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductImage } from '../../features/products/services/productImage';

const CART_STORAGE_KEY = 'stone-store-cart';
const CartContext = createContext(null);

function getStoredCart() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const storedCart = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(storedCart) ? storedCart : [];
  } catch {
    return [];
  }
}

function createCartItemId(productId, options) {
  const signature = [
    productId,
    options.dimensions?.trim() || '',
    options.thickness?.trim() || '',
    options.finishType?.trim() || '',
  ].join('|');

  return `${productId}-${encodeURIComponent(signature)}`;
}

function getUnitPrice(product) {
  return product.priceStatus === 'fixed' && Number.isFinite(Number(product.price))
    ? Number(product.price)
    : null;
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getStoredCart);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback((product, options = {}) => {
    const normalizedOptions = {
      quantity: Math.max(1, Number(options.quantity) || 1),
      dimensions: options.dimensions?.trim() || '',
      thickness: options.thickness?.trim() || '',
      finishType: options.finishType?.trim() || '',
      notes: options.notes?.trim() || '',
    };
    const cartItemId = createCartItemId(product.id, normalizedOptions);
    const unitPrice = getUnitPrice(product);

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.cartItemId === cartItemId);

      if (existingItem) {
        return currentItems.map((item) =>
          item.cartItemId === cartItemId
            ? {
                ...item,
                quantity: item.quantity + normalizedOptions.quantity,
                notes: normalizedOptions.notes || item.notes,
              }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          cartItemId,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          englishName: product.englishName,
          arabicName: product.arabicName,
          mainImage: getProductImage(product),
          quantity: normalizedOptions.quantity,
          dimensions: normalizedOptions.dimensions,
          thickness: normalizedOptions.thickness,
          finishType: normalizedOptions.finishType,
          notes: normalizedOptions.notes,
          priceStatus: product.priceStatus || 'contact',
          unitPrice,
        },
      ];
    });

    return cartItemId;
  }, []);

  const removeFromCart = useCallback((cartItemId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.cartItemId !== cartItemId),
    );
  }, []);

  const updateCartItem = useCallback((cartItemId, updates) => {
    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item.cartItemId !== cartItemId) {
          return item;
        }

        return {
          ...item,
          ...updates,
          quantity: Math.max(1, Number(updates.quantity ?? item.quantity) || 1),
        };
      }),
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );
  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          item.unitPrice === null ? total : total + item.unitPrice * item.quantity,
        0,
      ),
    [cartItems],
  );
  const hasPriceInquiryItems = useMemo(
    () => cartItems.some((item) => item.unitPrice === null),
    [cartItems],
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartSubtotal,
      hasPriceInquiryItems,
      addToCart,
      removeFromCart,
      updateCartItem,
      clearCart,
    }),
    [
      addToCart,
      cartCount,
      cartItems,
      cartSubtotal,
      clearCart,
      hasPriceInquiryItems,
      removeFromCart,
      updateCartItem,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }

  return context;
}
