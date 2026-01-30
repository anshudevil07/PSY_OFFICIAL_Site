import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import '../styles/BlogSinglePageStyle.css';

const BlogSingle = () => {
  const { id } = useParams();
  const post = blogPosts[id];

  useEffect(() => {
    if (post) {
      document.title = `${post.title} - PSY Maison Works`;
      
      // Animation for content elements
      const elementsToAnimate = document.querySelectorAll('.post-content > *');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1
      });

      elementsToAnimate.forEach(element => {
        observer.observe(element);
      });

      return () => {
        elementsToAnimate.forEach(element => {
          observer.unobserve(element);
        });
      };
    }
  }, [post]);

  if (!post) {
    return (
      <main>
        <article className="blog-post-article">
          <div className="container" style={{ textAlign: 'center', padding: '50px 0' }}>
            <h1>Post Not Found</h1>
            <p>The article you are looking for does not exist or has been moved.</p>
            <p>Please return to the <Link to="/blog" style={{ textDecoration: 'underline', color: 'var(--accent-orange)' }}>main blog page</Link>.</p>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main>
      <article id="post-container" className="blog-post-article">
        <div className="container">
          <div className="post-header">
            <h1>{post.title}</h1>
            <span className="post-date">{post.date}</span>
          </div>
          <div 
            className="post-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>
    </main>
  );
};

export default BlogSingle;