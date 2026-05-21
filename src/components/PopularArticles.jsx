import React, { useState } from 'react';
import './Sidebar.css';
import Popular from '../assets/pplr.png'

const PopularArticles = ({ articles }) => {
  // Sort by views + likes
  const popularArticles = articles
    .sort((a, b) => b.views + b.likes - (a.views + a.likes))
    .slice(0, 5);

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % popularArticles.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? popularArticles.length - 1 : prev - 1
    );
  };

  return (
    <div className="section">
      <h3 className="section-title">
        <img src={Popular} alt="P" className="icon" />
        <span className="title-text">Popular</span>
      </h3>
      <div className="section-content slider">
        <button onClick={prevSlide} className="nav-btn">◀</button>
        <div className="slide">
          <img src={popularArticles[currentIndex].thumbnail} alt="thumbnail" className="thumbnail" />
          <h4>{popularArticles[currentIndex].title}</h4>
          <p>Views: {popularArticles[currentIndex].views} | Likes: {popularArticles[currentIndex].likes}</p>
        </div>
        <button onClick={nextSlide} className="nav-btn">▶</button>
      </div>
    </div>
  );
};

export default PopularArticles;