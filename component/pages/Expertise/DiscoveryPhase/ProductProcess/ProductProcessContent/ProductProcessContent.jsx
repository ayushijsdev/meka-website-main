import React from 'react';
import './ProductProcessContent.scss';
function ProductProcessContent({ duration, header, info, Card }) {
  return (
    <div className='product-process-content-wrapper'>
      <div className='content-header-wrapper'>
        <div className='title-info'>
          <h2 className='sub_header_font fw-6'>{header}</h2>
          <p className='content_para'>{info}</p>
        </div>
        <h4 className='content_para fw-4'>{duration}</h4>
      </div>
      <div className='cards'>
        {Card.map((item, index) => (
          <React.Fragment key={index}>
            <div className='card'>
              <ul className='sub_part_header fw-6'>
                {item.title}
                {item.lists.map((list, i) => (
                  <li key={i}>{list}</li>
                ))}
              </ul>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default ProductProcessContent;
