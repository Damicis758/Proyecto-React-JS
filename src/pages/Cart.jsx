import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { Helmet } from "react-helmet-async";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  const total = cart.reduce(
    (acumulado, producto) =>
      acumulado + producto.precio * producto.cantidad,
    0
  );

  return (
    <>
      <Helmet>
        <title>SuperZener | Carrito</title>
      </Helmet>
      <Navbar />

      <main
        style={{
          padding: "40px",
        }}
      >
        <h1>Carrito</h1>

        {cart.length === 0 ? (
          <p>El carrito está vacío.</p>
        ) : (
          <>
            {cart.map((producto, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <h3>{producto.nombre}</h3>

                <p>Precio: ${producto.precio}</p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "10px",
                  }}
                >
                  <button
                    onClick={() => decreaseQuantity(producto.nombre)}
                  >
                    -
                  </button>

                  <strong>{producto.cantidad}</strong>

                  <button
                    onClick={() => increaseQuantity(producto.nombre)}
                  >
                    +
                  </button>
                </div>

                <p>
                  Subtotal: $
                  {producto.precio * producto.cantidad}
                </p>
              </div>
            ))}

            <hr />

            <h2>Total: ${total}</h2>
            <button
              onClick={clearCart}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                backgroundColor: "#d32f2f",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              🗑 Vaciar carrito
            </button>
          </>
        )}
      </main>
    </>
  );
}

export default Cart;