import { useEffect,useState } from "react";
import { Link, useParams } from "react-router-dom";
import {API} from "../utils/api"

export default function Product() {
  const { id } = useParams();
    const [product, setProduct] = useState([]);
  useEffect(()=> {
      fetch(`${API}/first/apiProduct`)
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
      <p>📍Rs. {product.price}</p>
      <p>🥳Order has been placed successfully !</p>
    </div>
  );
}
