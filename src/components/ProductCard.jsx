import styled from "styled-components";
import { Card, Button } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { theme } from "../styles/theme";
import { FaMobileAlt } from "react-icons/fa";

const StyledCard = styled(Card)`
  width: 18rem;
  border: none;
  border-radius: ${theme.borderRadius.large};
  box-shadow: ${theme.shadows.card};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.2);
  }
`;

function ProductCard({ nombre, precio }) {
  const { addToCart } = useCart();

  function agregarProducto() {
    addToCart({
      nombre,
      precio,
    });

  }

  return (
    <StyledCard>
      <Card.Body className="text-center">

        <div
          style={{
            fontSize: "3rem",
            color: theme.colors.primary,
            marginBottom: "10px",
          }}
        >
          <FaMobileAlt />
        </div>
        
        <Card.Title>{nombre}</Card.Title>

        <Card.Text
          style={{
            color: theme.colors.primary,
            fontSize: "1.5rem",
            fontWeight: "bold",
          }}
        >
          ${precio}
        </Card.Text>

        <Button
          variant="warning"
          onClick={agregarProducto}
        >
          Agregar al carrito
        </Button>

      </Card.Body>
    </StyledCard>
  );
}

export default ProductCard;