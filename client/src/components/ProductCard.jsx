import React from 'react';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => (
  <div className="product-card">
    <div className="product-card-img-container">
      <img
        src={`/${product.image_url}`}
        alt={`${product.brand} ${product.model}`}
        className="product-card-img"
      />
    </div>
    <div className="product-card-info">
      <h4 className="product-card-title">
        {product.brand} {product.model}
      </h4>
      <p><b>RAM:</b> {product.ram_gb} GB</p>
      <p><b>Almacenamiento:</b> {product.storage_gb} GB</p>
      {product.gpu_model && <p><b>GPU:</b> {product.gpu_model}</p>}
      <p className='price'><b>${product.price}</b> </p>
    </div>
  </div>
);

export default ProductCard;