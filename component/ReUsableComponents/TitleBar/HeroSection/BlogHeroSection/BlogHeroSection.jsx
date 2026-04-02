import React, { useEffect, useState } from 'react';
import './BlogHeroSection.scss';
import { blogcontent, titles } from './BlogHeroSecData';

function BlogHeroSection() {
  const [selected, setSelected] = useState(0);
  const [animationIndex, setAnimationIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (animationIndex < 2) {
        setAnimationIndex(animationIndex + 1);
      } else {
        setAnimationIndex(0);
      }
    }, 2000);

    return () => {
      clearInterval(timer);
    };
  }, [animationIndex]);

  useEffect(() => {
    const contentChangeTimeout = setTimeout(() => {
      setSelected(animationIndex);
    }, 2000);

    return () => {
      clearTimeout(contentChangeTimeout);
    };
  }, [animationIndex]);
  const handleclick = () => {
    setSelected(selected === animationIndex);
  };
  return (
    <div className='blog-hero-section-wrapper'>
      {blogcontent.map(
        (item, i) =>
          animationIndex === i && (
            <div
              className={`blog-herosec-content-container ${
                selected === i ? 'active' : ''
              }`}
              key={i}
            >
              <img
                src={item.img}
                alt={item.topic}
              />
              <div className='right-side-blog-hero-section'>
                <h3 className='content_para_info fw-4'>{item.topic}</h3>
                <h1 className='header_font fw-6'>{item.heading}</h1>
                <p className='content_para fw-4'>{item.info}</p>
              </div>
            </div>
          )
      )}
      <div className='line-title-conatiner'>
        {titles.map((title, i) => (
          <div
            className='line-title'
            key={i}
          >
            <div className='line'>
              <div
                className={`inner-line ${
                  animationIndex === i ? 'line-active' : ''
                }`}
              ></div>
            </div>

            <h2
              className={`sub_part_header fw-4 ${
                animationIndex === i ? 'active' : ''
              }`}
            >
              {title}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogHeroSection;
