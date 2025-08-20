// src/components/ProductPage.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Products.css'; // ✅ Reuse shared styling
import SubMenu from './SubMenu';

const ProductPage = ({ title, data, brandKey, routePrefix }) => {
  const [selectedBrands, setSelectedBrands] = useState([]);
  const handleBrandToggle = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((item) => item !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const uniqueBrands = Array.from(new Set(data.map((item) => item[brandKey])));

  const filteredData =
    selectedBrands.length === 0
      ? data
      : data.filter((item) => selectedBrands.includes(item[brandKey]));

  return (
    <>
      <SubMenu />
      <div className="watch-page-container">
        <aside className="filter-sidebar">
          <h3 className="filter-title">Filter by {brandKey}</h3>
          {uniqueBrands.map((brand) => (
            <div key={brand} className="filter-option">
            <label className="filter-label">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandToggle(brand)}
              />
              <span>{brand}</span>
            </label>
          </div>          

          ))}
        </aside>


        <section className="product-grid">
          {filteredData.map((item) => (
            <div key={item.id} className="product-card">
              <Link to={`/${routePrefix}/${item.id}`} className="product-link">
                <div className="product-image">
                  <img src={item.image} alt={item.model} />
                </div>
                <div className="product-info">
                  <h4>{item[brandKey] || item.title}</h4>
                  <p>{item.model || item.title}</p>
                </div>
              </Link>
            </div>
          ))}
        </section>
      </div>
    </>
  );
};

export default ProductPage;
