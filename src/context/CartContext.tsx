/* eslint-disable react-hooks/exhaustive-deps */
import React, { createContext, useContext, type ReactNode } from 'react';
import type { CartItem } from '../types/Cart.type';
import { useUser } from './UserContext';
import { toast } from 'react-toastify';
import { toastComponentOptions } from '../util/Toast.options';

interface CartContextType {
     cartItems: CartItem[];
     cartItemCount: number;
     total: number;
     cartItemsIsLoading: boolean;
     productIsAdding: boolean;
     productAddToCart: (productId: string, quantity: number) => Promise<void>;
     loadCartItems: () => Promise<void>;
     removeItem?: (id: string) => Promise<void>;
     refreshCart: () => Promise<void>;
     removeProductInCart: (id: number) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

     const { userId } = useUser();

     const [cartItems, setCartItems] = React.useState<CartItem[]>([]);

     const [cartItemsIsLoading, setCartItemsIsLoading] = React.useState<boolean>(false);
     const [productIsAdding, setProductisAdding] = React.useState<boolean>(false);

     const [cartItemCount, setCartItemCount] = React.useState<number>(0);
     const [total, setTotal] = React.useState<number>(0);

     const loadCartItems = async () => {
          setCartItemsIsLoading(true);
          await fetch('/api/cart/get-products', {
               method: 'POST',
               credentials: 'include',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ userId: userId }),
          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Failed to fetch cart items');
               })
               .then(data => {
                    if (data.status) {
                         setCartItems(data.cartList);
                         setCartItemCount(data.cartList.length);
                         setTotal(data.cartList.reduce((acc: number, item: CartItem) => acc + item.price * item.quantity, 0));
                         return;
                    } else {
                         setCartItems([]);
                         setCartItemCount(0);
                         setTotal(0);
                    }
               })
               .catch(error => console.error('Error fetching cart items:', error))
               .finally(() => setCartItemsIsLoading(false));
     }

     const productAddToCart = React.useCallback(async (productId: string, quantity: number) => {
          setProductisAdding(true);
          await fetch(`/api/cart/add-product`, {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               credentials: 'include',
               body: JSON.stringify({ userId: userId, productId: productId, quantity: quantity }),
          })
               .then(response => {
                    if (response.ok) return response.json();
                    throw new Error('Failed to add product to cart');
               })
               .then(data => {
                    if (data.status) {
                         toast.success('User cart updated successfully.', toastComponentOptions);
                    } else toast.error(data.message, toastComponentOptions);
                    return;
               })
               .finally(() => { setProductisAdding(false); loadCartItems(); });

     }, [userId]);

     const removeProductInCart = async (id: number) => {
          await fetch(`/api/cart/delete-product`, {
               method: 'DELETE',
               headers: { 'Content-Type': 'application/json' },
               credentials: 'include',
               body: JSON.stringify({ userId: userId, cartItemId: id }),
          })
               .then(response => {
                    if (response.ok) return response.json();
                    else throw new Error('Failed to remove item from cart');
               })
               .then(data => {
                    if (data.status) {
                         toast.success(data.message, toastComponentOptions);
                    } else {
                         toast.error(data.message, toastComponentOptions);
                    }
                    return;
               })
               .catch(error => console.error('Error removing item from cart:', error))
               .finally(() => loadCartItems());
     }

     const refreshCart = React.useCallback(async () => {
          await loadCartItems();
     }, [loadCartItems]);

     return (
          <CartContext.Provider value={
               {
                    total,
                    cartItems,
                    productIsAdding,
                    cartItemCount,
                    cartItemsIsLoading,
                    removeProductInCart,
                    productAddToCart,
                    loadCartItems,
                    refreshCart
               }}>
               {children}
          </CartContext.Provider>
     );
};

export const useCart = () => {
     const context = useContext(CartContext);
     if (!context) {
          throw new Error('useCart must be used within CartProvider');
     }
     return context;
};