import React, { useState } from 'react';
import './ProductProcess.scss';
import ProductProcessContent from './ProductProcessContent/ProductProcessContent';
import { productprocessdata } from './ProductProcessContent/ProductProcessdata';
function ProductProcess() {
  const [selectedStack, setSelectedStack] = useState(0);
  //   const sections = ['Preparation', 'Deep dive', 'Solution definition'];
  const showSection = (index) => {
    setSelectedStack(index);
  };
  const showPrevSection = () => {
    setSelectedStack(selectedStack - 1);
  };

  const showNextSection = () => {
    setSelectedStack(selectedStack + 1);
  };

  return (
    <div className='product-process-wrapper'>
      <div className='product-text-wrapper'>
        <h2 className='sub_header_font fw-6'>Product discovery process</h2>
        <div className='prev-next'>
          <h3
            className='sub_part_header fw-6'
            onClick={showPrevSection}
          >
            Prev
          </h3>
          <h3
            className='sub_part_header fw-6'
            onClick={showNextSection}
          >
            Next
          </h3>
        </div>
      </div>
      <div className='header-wrapper-container'>
        <div className='header-wrapper'>
          <div
            className='preparation-content '
            onClick={showSection.bind(null, 0)}
          >
            <h3
              className={`content_para fw-6 ${
                selectedStack === 0 ? 'active' : ''
              }`}
            >
              Preparation
            </h3>
            <div
              className={`duration-draw ${selectedStack === 0 ? 'active' : ''}`}
            >
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
            <div className='duration-day'>
              <h4 className='content_para_info'>Day1</h4>
              <h4 className='content_para_info'>Day3</h4>
            </div>
          </div>
          <div
            className='Deep-content'
            onClick={showSection.bind(null, 1)}
          >
            <h3
              className={`content_para fw-6 ${
                selectedStack === 1 ? 'active' : ''
              }`}
            >
              Deep dive
            </h3>
            <div
              className={`duration-draw ${selectedStack === 1 ? 'active' : ''}`}
            >
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
            <div className='duration-day'>
              <h4 className='content_para_info'>Day4</h4>
              <h4 className='content_para_info'>Day10</h4>
            </div>
          </div>
          <div
            className='solution-content'
            onClick={showSection.bind(null, 2)}
          >
            <h3
              className={`content_para fw-6 ${
                selectedStack === 2 ? 'active' : ''
              }`}
            >
              Solution definition
            </h3>
            <div
              className={`duration-draw ${selectedStack === 2 ? 'active' : ''}`}
            >
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
              <div className='dot'></div>
            </div>
            <div className='duration-day'>
              <h4 className='content_para_info'>Day10</h4>
              <h4 className='content_para_info'>Day15</h4>
            </div>
          </div>
        </div>
      </div>
      {productprocessdata[selectedStack] && (
        <ProductProcessContent {...productprocessdata[selectedStack]} />
      )}
    </div>
  );
}

export default ProductProcess;
