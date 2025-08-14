import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';
import ProductGrid from '../components/ProductGrid';

const Store = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const bestSellers = products.slice(0, 5);
  const promotions = products.filter(p => p.price < 3000000);
  const recommended = products.filter(p => p.ram_gb >= 16);

  return (
    <div>
      <h2>Más vendidos</h2>
      <ProductGrid products={bestSellers} />

      <h2>Promociones</h2>
      <ProductGrid products={promotions} />

      <h2>Recomendados para ti</h2>
      <ProductGrid products={recommended} />
    </div>
  );
};

export default Store;