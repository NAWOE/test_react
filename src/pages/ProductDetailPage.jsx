import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = useSelector((state) =>
    state.products.allProducts.find((p) => p.id == id)
  );

  if (!product) {
    return (
      <div>
        <h2>Продукт не найден</h2>
        <Link to="/products">Вернуться к списку</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/products">← Назад к списку</Link>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} style={{ maxWidth: '300px' }} />
      <p>
        <strong>Категория:</strong> {product.category}
      </p>
      <p>
        <strong>Цена:</strong> ${product.price}
      </p>
      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetailPage;