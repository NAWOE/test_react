
import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeProduct, toggleProductLike } from '../store/productsSlice';
import './ProductCard.css';

const ProductCard = ({ productInfo }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onLikeClick = (event) => {
    event.stopPropagation();
    dispatch(toggleProductLike(productInfo.id));
  };

  const onDeleteClick = (event) => {
    event.stopPropagation();
    dispatch(removeProduct(productInfo.id));
  };

  const onCardClick = () => {
    navigate(`/products/${productInfo.id}`);
  };

  const likeButtonClass = `ProductCard__button ${
    productInfo.isLiked ? 'ProductCard__like-button--liked' : ''
  }`;

  return (
    <div className="ProductCard" onClick={onCardClick}>
      <div className="ProductCard__image-container">
        <img
          src={productInfo.image}
          alt={productInfo.title}
          className="ProductCard__image"
        />
      </div>
      <div className="ProductCard__content">
        <h3 className="ProductCard__title">{productInfo.title}</h3>
        <p className="ProductCard__description">{productInfo.description}</p>
      </div>
      <div className="ProductCard__actions">
        <button onClick={onLikeClick} className={likeButtonClass}>
          ❤
        </button>
        <button onClick={onDeleteClick} className="ProductCard__button">
          🗑️
        </button>
      </div>
    </div>
  );
};
export default ProductCard;