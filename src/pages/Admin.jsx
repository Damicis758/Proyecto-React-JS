import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../services/firebase";

import Navbar from "../components/Navbar";
import { Modal, Button } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Helmet } from "react-helmet-async";

function Admin() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  const [productos, setProductos] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [productoEditando, setProductoEditando] = useState(null);

  async function obtenerProductos() {
    const querySnapshot = await getDocs(collection(db, "productos"));

    const listaProductos = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setProductos(listaProductos);
  }

  useEffect(() => {
    obtenerProductos();
  }, []);

  async function guardarProducto() {
    if (!nombre || !precio || !stock) {
      alert("Completá todos los campos.");
      return;
    }
    if (productoEditando) {
      try {
        await updateDoc(doc(db, "productos", productoEditando.id), {
          nombre,
          precio: Number(precio),
          stock: Number(stock),
        });

        alert("Producto actualizado correctamente.");

        setProductoEditando(null);
        setNombre("");
        setPrecio("");
        setStock("");

        obtenerProductos();

        return;
      } catch (error) {
        alert("No se pudo actualizar el producto.");
        console.error(error);
        return;
      }
}
    try {
      await addDoc(collection(db, "productos"), {
        nombre,
        precio: Number(precio),
        stock: Number(stock),
      });

      alert("Producto agregado correctamente.");

      setNombre("");
      setPrecio("");
      setStock("");

      obtenerProductos();
    } catch (error) {
      alert("Ocurrió un error al guardar el producto.");
      console.error(error);
    }
  }

  async function eliminarProducto(id) {
    setProductoAEliminar(id);
    setMostrarModal(true);
    return;
    //const confirmar = window.confirm(
    //  "¿Querés eliminar este producto?"
    //);

    //if (!confirmar) return;

    try {
      await deleteDoc(doc(db, "productos", id));
      obtenerProductos();
    } catch (error) {
      alert("No se pudo eliminar el producto.");
      console.error(error);
    }
  }

  function editarProducto(producto) {
    setProductoEditando(producto);


    setNombre(producto.nombre);
    setPrecio(producto.precio);
    setStock(producto.stock);
  }

  return (
    <>
      <Helmet>
        <title>SuperZener | Administración</title>
      </Helmet>
      <Navbar />

      <main
        style={{
          padding: "40px",
          maxWidth: "700px",
        }}
      >
        <h1>Administración</h1>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        <br />
        <br />

        <button onClick={guardarProducto}>
          {productoEditando ? "Actualizar producto" : "Guardar producto"}
        </button>

        <hr style={{ margin: "40px 0" }} />

        <h2>Productos cargados</h2>

        {productos.map((producto) => (
          <div
            key={producto.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
          >
            <h3>{producto.nombre}</h3>

            <p>Precio: ${producto.precio}</p>

            <p>Stock: {producto.stock}</p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px",
              }}
            >
              <button
                onClick={() => editarProducto(producto)}
              >
                <>
                  <FaEdit style={{ marginRight: "6px" }} />
                  Editar
                </>
              </button>

              <button
                onClick={() => eliminarProducto(producto.id)}
                style={{
                  backgroundColor: "#d32f2f",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                <>
                  <FaTrash style={{ marginRight: "6px" }} />
                  Eliminar
                </>
              </button>
            </div>
          </div>
        ))}
      </main>
      
      <Modal show={mostrarModal} onHide={() => setMostrarModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Estás seguro de que querés eliminar este producto?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setMostrarModal(false)}>
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={async () => {
              try {
                await deleteDoc(doc(db, "productos", productoAEliminar));
                obtenerProductos();
                setMostrarModal(false);
              } catch (error) {
                alert("No se pudo eliminar el producto.");
                console.error(error);
              }
            }}
          >
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
      
    </>
  );
}

export default Admin;