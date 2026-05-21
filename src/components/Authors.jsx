import React from 'react';
import './Sidebar.css';
import Authorss from '../assets/author.png'

const Authors = ({ authors }) => {
  const handleAuthorClick = (author) => {
    alert(`Open component for ${author.name}`);
  };

  return (
    <div className="section">
      <h3 className="section-title">
        <img src={Authorss} alt="A" className="icon" />
        <span className="title-text">Authors</span>
      </h3>
      <div className="section-content">
        {authors.map((author) => (
          <div key={author.id} className="author-item" onClick={() => handleAuthorClick(author)}>
            <span className="author-name">{author.name}</span>
            <span className="author-count">{author.articles} articles</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Authors;