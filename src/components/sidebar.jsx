import React from 'react';
import Categories from './Categories';
import PopularArticles from './PopularArticles';
import Authors from './Authors';
import './Sidebar.css';
import ActionButton from './sidebar_button';

const Sidebar = () => {
  // Articles JSON
  const articles = [
    { id: 1, title: "AI in Strategy", category: "Strategy", views: 120, likes: 30, thumbnail: "https://via.placeholder.com/150" },
    { id: 2, title: "Manifestation Tips", category: "The Manifestation", views: 200, likes: 50, thumbnail: "https://via.placeholder.com/150" },
    { id: 3, title: "Recent Trends", category: "The Recents", views: 300, likes: 80, thumbnail: "https://via.placeholder.com/150" },
    { id: 4, title: "Suggestions for Growth", category: "Some Suggestions", views: 150, likes: 40, thumbnail: "https://via.placeholder.com/150" },
    { id: 5, title: "AI Future", category: "Strategy", views: 400, likes: 100, thumbnail: "https://via.placeholder.com/150" },
    { id: 6, title: "AI Future", category: "fuck", views: 400, likes: 100, thumbnail: "https://via.placeholder.com/150" },
  ];

  // Authors JSON
  const authors = [
    { id: "a1", name: "Abhay sharma ", articles: 12 },
    { id: "a2", name: "Jane Smith", articles: 8 },
    { id: "a3", name: "Alex Johnson", articles: 15 },
  ];

  return (
    <div className="sidebar">
      
      {/* ✅ Action buttons stacked above Categories */}
      <ActionButton
        onSearchClick={() => alert("Search clicked")}
        onWriteClick={() => alert("Write New clicked")}
      />


      <Categories articles={articles} />
      <PopularArticles articles={articles} />
      <Authors authors={authors} />
    </div>
  );
};

export default Sidebar;