// src/stores/components/ProductPreview.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ProductPreview.css'; // optional for custom styling

const ProductPreview = ({ title, data, linkTo }) => {
  const firstFiveItems = data.slice(0, 6);

  return (
    <div className="product-preview">
      <div className="proTitle">
        <h2>{title}</h2>
        <Link to={linkTo} className="view-all">View All ➜</Link>
      </div>

      <div className="proSection">
        {firstFiveItems.map((item, index) => (
          <div key={index} className="imgBox">
            <Link to={linkTo}>
              <img className="proImage" src={item.image} alt={item.model || item.brand || 'Product'} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPreview;
