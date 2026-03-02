import React from "react";

const componentes = [
  {
    id: 1,
    nombre: "Procesador",
    modelo: "AMD Ryzen 5 5600X",
    precio: 900000,
    descripcion: "Excelente rendimiento para gaming en 1080p y 1440p."
  },
  {
    id: 2,
    nombre: "Tarjeta Grafica",
    modelo: "RTX 3060",
    precio: 1500000,
    descripcion: "Ideal para juegos actuales en alta calidad."
  },
  {
    id: 3,
    nombre: "Memoria RAM",
    modelo: "16GB DDR4 3200MHz",
    precio: 350000,
    descripcion: "Cantidad recomendada para gaming moderno."
  },
  {
    id: 4,
    nombre: "SSD",
    modelo: "NVMe 1TB",
    precio: 400000,
    descripcion: "Carga rapida de juegos y sistema."
  }
];

function App() {
  const total = componentes.reduce((acc, item) => acc + item.precio, 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.titulo}>PC Gamer Builder 🎮</h1>

      {componentes.map((item) => (
        <div key={item.id} style={styles.card}>
          <h2>{item.nombre}</h2>
          <p><strong>Modelo:</strong> {item.modelo}</p>
          <p>{item.descripcion}</p>
          <p style={styles.precio}>
            ${item.precio.toLocaleString()} COP
          </p>
        </div>
      ))}

      <h2 style={styles.total}>
        Total: ${total.toLocaleString()} COP
      </h2>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#121212",
    minHeight: "100vh",
    padding: "20px",
    color: "white",
    fontFamily: "Arial"
  },
  titulo: {
    textAlign: "center",
    color: "#00ff99"
  },
  card: {
    backgroundColor: "#1e1e1e",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "10px"
  },
  precio: {
    color: "#00ff99",
    fontWeight: "bold"
  },
  total: {
    textAlign: "center",
    marginTop: "30px",
    color: "#00ffcc"
  }
};

export default App;