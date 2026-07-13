import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { Helmet } from "react-helmet-async";
import { db } from "../services/firebase";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { Spinner, Pagination } from "react-bootstrap";

function Products() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);

  const productosPorPagina = 4;

  useEffect(() => {
    async function obtenerProductos() {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "productos"));

      const listaProductos = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProductos(listaProductos);
      setLoading(false);
    }

    obtenerProductos();
  }, []);

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const indiceUltimoProducto = paginaActual * productosPorPagina;
  const indicePrimerProducto = indiceUltimoProducto - productosPorPagina;

  const productosPaginados = productosFiltrados.slice(
    indicePrimerProducto,
    indiceUltimoProducto
  );

  const totalPaginas = Math.ceil(
    productosFiltrados.length / productosPorPagina
  );

  return (
    <>
      <Helmet>
        <title>SuperZener | Catálogo</title>
      </Helmet>

      <Navbar />

      <main
        style={{
          padding: "40px",
        }}
      >
        <h1>Catálogo</h1>

        <input
          type="text"
          placeholder="🔍 Buscar celular..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{
            marginTop: "20px",
            marginBottom: "30px",
            padding: "10px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "200px",
            }}
          >
            <Spinner 
              animation="border"
              style={{ color: "#FACC15" }} 
            />
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            }}
          >
            {productosPaginados.map((producto) => (
              <ProductCard
                key={producto.id}
                nombre={producto.nombre}
                precio={producto.precio}
              />
            ))}
          </div>
        )}
        {!loading && totalPaginas > 1 && (
          <Pagination
            className="justify-content-center mt-4"
          >
            <Pagination.Prev
              disabled={paginaActual === 1}
              onClick={() =>
                setPaginaActual(paginaActual - 1)
              }
            />

            {[...Array(totalPaginas)].map((_, index) => (
              <Pagination.Item
                key={index + 1}
                active={paginaActual === index + 1}
                onClick={() =>
                  setPaginaActual(index + 1)
                }
              >
                {index + 1}
              </Pagination.Item>
            ))}

            <Pagination.Next
              disabled={paginaActual === totalPaginas}
              onClick={() =>
                setPaginaActual(paginaActual + 1)
              }
            />
          </Pagination>
        )}
      </main>
    </>
  );
}

export default Products;