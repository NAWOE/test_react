import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addProduct } from '../store/productsSlice';

const CreateProductPage = () => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleFormSubmit = (event) => {
    event.preventDefault();

    if (title.length < 3 || !price || description.length < 10) {
      alert('Пожалуйста, заполните все поля корректно.');
      return;
    }

    const newProductData = {
      title,
      price: parseFloat(price),
      description,
      image: 'https://via.placeholder.com/150',
      category: 'Свой товар',
    };

    dispatch(addProduct(newProductData));
    navigate('/products');
  };

  return (
    <div>
      <h1>Создание нового продукта</h1>
      <form onSubmit={handleFormSubmit}>
        <div>
          <label>Название (мин. 3 символа)</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label>Цена</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div>
          <label>Описание (мин. 10 символов)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <button type="submit">Создать</button>
      </form>
    </div>
  );
};

export default CreateProductPage;