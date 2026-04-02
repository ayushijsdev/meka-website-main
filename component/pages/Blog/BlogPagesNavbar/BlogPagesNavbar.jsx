import React, { useState } from 'react';
import './BlogPagesNavbar.scss';
import { FaSearch } from 'react-icons/fa';
import { pagenames } from './BlogPagesData';
function BlogPagesNavbar({ selected, setSelected }) {
  return (
    <div className='blog-pages-navbar-wrapper'>
      <div className='blog-navbar-container'>
        <div className='blog-pages-buttons'>
          {pagenames.map((item, i) => (
            <div
              className='pagename-content'
              key={i}
            >
              <button
                className={`${selected === item.slug ? 'active' : ''}`}
                onClick={() => setSelected(item.slug)}
              >
                <span className='content_para fw-4 '>{item.pageName}</span>
              </button>
            </div>
          ))}
        </div>
        <div className='searchbar'>
          <FaSearch className='i' />
          <input
            type='text'
            name='text'
            id='text'
            placeholder='Search'
          />
        </div>
      </div>
    </div>
  );
}

export default BlogPagesNavbar;
