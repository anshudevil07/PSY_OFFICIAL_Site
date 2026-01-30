import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import '../styles/blogStyle.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('most-recent');

  useEffect(() => {
    // Convert blogPosts object to array and sort by date
    const postsArray = Object.values(blogPosts);
    const sortedPosts = postsArray.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortBy === 'most-recent' ? dateB - dateA : dateA - dateB;
    });
    
    // Filter by search term
    const filteredPosts = sortedPosts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.cardDescription.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    setPosts(filteredPosts);
  }, [searchTerm, sortBy]);

  const featuredPost = posts.find(post => post.featured);
  const recentPosts = posts.filter(post => !post.featured).slice(0, 3);

  return (
    <main className="blog-main-content">
      <div className="container">
        <h1 className="blog-title">Our Blog</h1>

        {/* Top Section */}
        <section className="blog-top-section">
          {/* Featured Post */}
          {featuredPost && (
            <div className="featured-post-card">
              <img
                src={featuredPost.cardImage}
                alt={featuredPost.title}
                className="featured-post-image"
              />
              <div className="featured-post-overlay">
                <div className="featured-post-content">
                  <h2>
                    <Link to={`/blog/${featuredPost.id}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <div className="post-meta">
                    <span><i className="fas fa-calendar-alt"></i> {featuredPost.date}</span>
                    <span><i className="fas fa-tag"></i> {featuredPost.category}</span>
                  </div>
                  <p>{featuredPost.cardDescription}</p>
                </div>
              </div>
            </div>
          )}

          {/* Recent Posts List */}
          <div className="recent-posts-list">
            {recentPosts.map(post => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="recent-post-item"
              >
                <img src={post.cardImage} alt={post.title} />
                <div className="recent-post-content">
                  <h3>{post.title}</h3>
                  <div className="post-meta-small">
                    <span><i className="fas fa-calendar-alt"></i> {post.date}</span>
                    <span><i className="fas fa-tag"></i> {post.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Filter Section */}
        <section className="blog-filter-section">
          <form className="search-form" onSubmit={(e) => e.preventDefault()}>
            <input  
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          <div className="filter-dropdown">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="most-recent">Most recent</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="blog-grid-section">
          {posts.map(post => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="blog-card"
            >
              <img
                src={post.cardImage}
                alt={post.title}
                className="blog-card-image"
              />
              <div className="blog-card-content">
                <h3>{post.title}</h3>
                <div className="post-meta">
                  <span><i className="fas fa-calendar-alt"></i> {post.date}</span>
                  <span><i className="fas fa-tag"></i> {post.category}</span>
                </div>
                <p>{post.cardDescription}</p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
};

export default Blog;