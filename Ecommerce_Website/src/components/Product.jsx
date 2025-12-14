import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {API} from "../utils/api";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState([]);
  useEffect(()=> {
    fetch(`${API}/first/apiproduct`)
    .then(res => res.json())
    .then(allproducts => {
      const product = allproducts.find(p => p._id === id);
      setProduct(product);
    })
  })

  if (!product) return <p>Product not found!👎</p>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} width="350" />
      <h3>📍{product.name}</h3>
      <p>📍{product.description}</p>
      <p>📍Rs. {product.price}</p>
      <Link to = {`/buynow/${product._id}`}>
      <button>Buy Now!🛍️</button>
      </Link>
    </div>
  );
}

