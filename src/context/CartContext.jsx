import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  function addToCart(producto) {
  const productoExistente = cart.find(
    (item) => item.nombre === producto.nombre
  );

  if (productoExistente) {
    const carritoActualizado = cart.map((item) =>
      item.nombre === producto.nombre
        ? { ...item, cantidad: item.cantidad + 1 }
        : item
    );

    setCart(carritoActualizado);
  } else {
    setCart([
      ...cart,
      {
        ...producto,
        cantidad: 1,
      },
    ]);
  }
}

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
  function increaseQuantity(nombre) {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item.nombre === nombre
        ? { ...item, cantidad: item.cantidad + 1 }
        : item
    )
  );
}

function decreaseQuantity(nombre) {
  setCart((prevCart) =>
    prevCart
      .map((item) =>
        item.nombre === nombre
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      )
      .filter((item) => item.cantidad > 0)
  );
}

function clearCart() {
  setCart([]);
}

}

export function useCart() {
  return useContext(CartContext);
}