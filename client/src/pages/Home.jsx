import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ProductGrid from '../components/ProductGrid';
import ChatBotPanel from '../components/ChatBotPanel';
import { fetchProducts } from '../services/api';
import '../styles/home.css';

const Home = () => {
  const [filter, setFilter] = useState('all');
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  return (
    <div className='home'>
      <Navbar onFilter={setFilter} />
      <ProductGrid products={products} />
      <ChatBotPanel />
    </div>
  );
};

export default Home;


