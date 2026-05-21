import React from 'react';
import './Sidebar.css';
import Categoriess from '../assets/categories.png'

const Categories = ({ articles }) => {
  // Count unique categories
  const categoryCounts = articles.reduce((acc, article) => {
    acc[article.category] = (acc[article.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="section">
      <h3 className="section-title">
        <img src={Categoriess} alt="C" className="icon" />
        <span className="title-text">Categories</span>
      </h3>
      <div className="section-content">
        {Object.entries(categoryCounts).map(([category, count], idx) => (
          <div key={idx} className="category-item">
            <span>{category} ({count})</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;