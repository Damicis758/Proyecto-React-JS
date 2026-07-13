import Navbar from "../components/Navbar";
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
      <Helmet>
        <title>SuperZener | Inicio</title>
      </Helmet>
      <Navbar />

      <main
        style={{
          padding: "40px",
        }}
      >
        <h1>Bienvenido a SuperZener</h1>

        <p>Los mejores celulares al mejor precio.</p>
      </main>
    </>
  );
}

export default Home;