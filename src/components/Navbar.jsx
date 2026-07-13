import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
  Badge,
} from "react-bootstrap";

import {
  FaHome,
  FaMobileAlt,
  FaShoppingCart,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";

function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const cantidadTotal = cart.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );
  async function cerrarSesion() {
    try {
      await signOut(auth);

      navigate("/");
    } catch (error) {
      alert("No se pudo cerrar la sesión.");
      console.error(error);
    }
  }

  return (
    <BootstrapNavbar
      expand="lg"
      style={{
        backgroundColor: "#181818",
        borderBottom: "3px solid #FACC15",
      }}
      variant="dark"
    >
      <Container>
        <BootstrapNavbar.Brand
          as={Link}
          to="/home"
          style={{
            color: "#FACC15",
            fontWeight: "bold",
            fontSize: "1.5rem",
          }}
        >
          ⚡ SuperZener
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="navbar-nav" />

        <BootstrapNavbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">

            <Nav.Link as={Link} to="/home">
              <>
                <FaHome style={{ marginRight: "6px" }} />
                Inicio
              </>
            </Nav.Link>

            <Nav.Link as={Link} to="/productos">
              <>
                <FaMobileAlt style={{ marginRight: "6px" }} />
                Productos
              </>
            </Nav.Link>

            <Nav.Link as={Link} to="/carrito">
              <>
                <FaShoppingCart style={{ marginRight: "6px" }} />
                Carrito{" "}
              </>
              <Badge bg="warning" text="dark">
                {cantidadTotal}
              </Badge>
            </Nav.Link>

            <Nav.Link as={Link} to="/admin">
              <>
                <FaUserShield style={{ marginRight: "6px" }} />
                Administración
              </>
            </Nav.Link>

            <Nav.Link
              onClick={cerrarSesion}
              style={{ cursor: "pointer" }}
            >
              <>
                <FaSignOutAlt style={{ marginRight: "6px" }} />
                Cerrar sesión
              </>
            </Nav.Link>

          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;