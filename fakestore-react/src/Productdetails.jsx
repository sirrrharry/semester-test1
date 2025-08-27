import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const Productdetails = () => {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div
      style={{maxWidth: "600px",margin: "20px auto",border: "1px solid #ccc",padding: "20px",
        borderRadius: "8px",boxShadow: "0 2px 8px rgba(0,0,0,0.1)",backgroundColor: "#fff",
      }}
    >
      <img src={product.image} alt={product.title}
        style={{display: "block",margin: "0 auto 20px",height: "240px", objectFit: "contain",
        }}
      />
      <h2
        style={{fontSize: "24px",fontWeight: "bold",marginBottom: "10px",textAlign: "center",
        }}
      >
        {product.title}
      </h2>
      <p
        style={{color: "#555",marginBottom: "15px",fontSize: "16px",lineHeight: "1.5",textAlign: "justify",
        }}
      >
        {product.description}
      </p>
      <p
        style={{color: "green",fontWeight: "bold",fontSize: "20px",textAlign: "center",marginBottom: "20px",
        }}
      >
        ${product.price}
      </p>
      <Link
        to="/"
        style={{display: "block",textAlign: "center",color: "#0074D9",fontWeight: "bold",textDecoration: "none",
        }}
      >
        ⬅ Back to Products
      </Link>
    </div>
  );
}; 

export default Productdetails;
