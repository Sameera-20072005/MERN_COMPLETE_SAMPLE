import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'
import {API} from "../utils/api";

export default function Products({ setCart, cart }) {
  const [products,setProducts]=useState([])
  useEffect(()=> {
  fetch(`${API}/first/apiproduct`)
  .then(res => res.json())
  .then(data => setProducts(data))
},[])
  const addToCart = (item) => {
    setCart([...cart, item]);
  };
  
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm("Are you sure, you want to delete?");
    if(!confirmDelete) return;
    const res = await fetch (`http://localhost:5000/first/deleteproduct/${id}`,
      {
        method : "DELETE",
      }
    );
    if(res.status == 204){
      alert("Product deleted successfully");
      setProducts(products.filter(p => p._id !== id));
    }else{
      alert("Error deleting product");
    }
  };

  return (
    <div>
      <h2>All Products😍</h2>
      <p>~~~~~~~~~~~~~~~~~~~</p>
      {products.map(p => (
        <div key={p._id} className="product-card">
          <img src={p.image} alt={p.name} width="350" /> <br></br>
          <h3>📍{p.name}</h3>
          <p>📍Rs.{p.price}</p>
          <p>📍{p.description}</p>
          <Link to={`/product/${p._id}`} className="view-btn">View</Link>
          <br></br>
          <button onClick={() => addToCart(p)}>Add To Cart</button>&nbsp;&nbsp;&nbsp;
          <button onClick = {() => deleteProduct(p._id)}>Delete</button>&nbsp;&nbsp;&nbsp;
          <br></br>
          <p>---------------------------------------------------------------</p>

        </div>
      ))}
    </div>
  );
}
