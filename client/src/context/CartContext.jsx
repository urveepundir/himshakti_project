import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {

    const exist = cartItems.find(
      (item) => item._id === product._id
    );

    if (exist) {

      setCartItems(
        cartItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

    } else {

      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
        },
      ]);

    }

  };

  const increaseQty = (id) => {

    setCartItems(
      cartItems.map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  };

  const decreaseQty = (id) => {

    setCartItems(
      cartItems
        .map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

  };

  const removeItem = (id) => {

    setCartItems(
      cartItems.filter((item) => item._id !== id)
    );

  };
  const clearCart = () => {
  setCartItems([]);
};

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (

    <CartContext.Provider
  value={{
    cartItems,
    addToCart,
    increaseQty,
    decreaseQty,
    removeItem,
    clearCart,
    totalPrice,
  }}
>

      {children}

    </CartContext.Provider>

  );

}