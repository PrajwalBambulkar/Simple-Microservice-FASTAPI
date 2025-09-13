import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    fetch("http://3.109.216.222:8000/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((e) => {
        console.error("Failed to fetch products:", e);
        setError("Failed to load data. Check backend connection.");
        setLoading(false);
      });
  }, []); // add backendUrl as dependency

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="App">
      <header className="App-header">
        <h1>Products from FastAPI Backend</h1>
        {products.length > 0 ? (
          <ul>
            {products.map((product) => (
              <li key={product.id}>
                <strong>{product.name}</strong> - ${product.price} (
                {product.quantity} left)
              </li>
            ))}
          </ul>
        ) : (
          <p>No products found.</p>
        )}
      </header>
    </div>
  );
}

export default App;

