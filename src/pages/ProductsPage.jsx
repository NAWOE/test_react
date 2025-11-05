import React, { useEffect, useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import ProductCard from '../components/ProductCard';

const ProductsPage = () => {
  const dispatch = useDispatch();
  const { allProducts, loadingStatus } = useSelector((state) => state.products);

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (loadingStatus === 'idle') {
      dispatch(fetchProducts());
    }
  }, [loadingStatus, dispatch]);

  const displayedProducts = useMemo(() => {
    let filtered = allProducts;

    if (activeFilter === 'liked') {
      filtered = filtered.filter((product) => product.isLiked);
    }

    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [allProducts, activeFilter, searchTerm]);

  if (loadingStatus === 'loading') {
    return <p>Загружаем продукты...</p>;
  }

  return (
    <>
      <h1>Каталог товаров</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Найти по названию..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={() => setActiveFilter('all')}>Все</button>
        <button onClick={() => setActiveFilter('liked')}>Избранные</button>
      </div>
      <div className="product-list">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} productInfo={product} />
        ))}
      </div>
    </>
  );
};

export default ProductsPage;