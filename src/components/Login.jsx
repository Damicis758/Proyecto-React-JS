import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { useNavigate } from "react-router-dom";

import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { Helmet } from "react-helmet-async";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  async function validarLogin() {
    let esValido = true;

    setEmailError("");
    setPasswordError("");
    setLoginError("");

    if (email.trim() === "") {
      setEmailError("El campo Email no puede estar vacío");
      esValido = false;
    }

    if (password.trim() === "") {
      setPasswordError("El campo contraseña no puede estar vacío");
      esValido = false;
    }

    if (!esValido) return;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (error) {
      setLoginError("Email o contraseña incorrectos");
    }
  }

  return (
    
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <Helmet>
        <title>SuperZener | Login</title>
      </Helmet>
      <Card
        style={{
          width: "420px",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 0 15px rgba(0,0,0,.2)",
        }}
      >
        <Card.Body>
          <h2 className="text-center mb-4">SuperZener</h2>

          {emailError && <Alert variant="danger">{emailError}</Alert>}
          {passwordError && <Alert variant="danger">{passwordError}</Alert>}
          {loginError && <Alert variant="danger">{loginError}</Alert>}

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                placeholder="Ingrese su email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Contraseña</Form.Label>

              <Form.Control
                type="password"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Button
              variant="warning"
              className="w-100"
              onClick={validarLogin}
            >
              Ingresar
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Login;