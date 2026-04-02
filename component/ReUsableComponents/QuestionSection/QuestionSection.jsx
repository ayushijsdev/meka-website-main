/* eslint-disable react/jsx-key */
import React, { useState } from 'react';
import FQASection from './FQASection';
import './QuestionSection.scss';
function QuestionSection({ title, info, fqa }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <div className='questionssections-wrapper'>
        <div className='question-title'>
          <h1 className='sub_header_font fw-6'>{title}</h1>
          <p className='content_para fw-4'>{info}</p>
        </div>
        <div className='question-main-wrapper'>
          <div className='questions-container'>
            {fqa.map((data, i) =>
              i % 2 == 1 ? (
                <FQASection
                  {...data}
                  isOpen={isOpen}
                  setIsOpen={setIsOpen}
                  key={i}
                />
              ) : null
            )}
          </div>
          <div className='questions-container'>
            {fqa.map((data, i) =>
              i % 2 !== 1 ? (
                <FQASection
                  {...data}
                  isOpen={isOpen}
                  setIsOpen={setIsOpen}
                  key={i}
                />
              ) : null
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuestionSection;
