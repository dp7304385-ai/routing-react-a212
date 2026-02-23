import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from "axios"
import Parent from './Parent'

function Product() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  const fetchproduct = async () => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      console.log(response.data);
    } catch (error) {
      console.log(error);

    }

  }

  useEffect(() => {
    fetchproduct()
  }, [])
  // https://fakestoreapi.com/products/3
  return (
    <div className="container mt-5">
      <div className="card p-4">

        <img src={product.image} width="200" />

        <h3>ID: {product.id}</h3>
        <h4>{product.title}</h4>
        <p>{product.description}</p>
        <h2>₹ {product.price}</h2>

        

      </div>
    </div>
  )


}

export default Product