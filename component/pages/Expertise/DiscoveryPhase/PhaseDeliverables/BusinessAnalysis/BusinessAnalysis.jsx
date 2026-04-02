import React from 'react';
import './BusinessAnalysis.scss';

function BusinessAnalysis({
  sectionIndex,
  analysisdata,
  headers,
  setSelectedStack,
}) {
  const section = analysisdata[sectionIndex];
  const isFirstSection = sectionIndex === 0;
  const isLastSection = sectionIndex === analysisdata.length - 1;

  return (
    <div className='business-analysis-wrapper'>
      <div className='analysis-container'>
        <div className='analysis-header'>
          <h1 className='sub_part_header fw-6'>{headers[sectionIndex]}</h1>
          <div className='prev-next'>
            <h3
              className='sub_part_header fw-6'
              onClick={() => {
                if (!isFirstSection) {
                  setSelectedStack(sectionIndex - 1);
                }
              }}
            >
              Prev
            </h3>
            <h3
              className='sub_part_header fw-6'
              onClick={() => {
                if (!isLastSection) {
                  setSelectedStack(sectionIndex + 1);
                }
              }}
            >
              Next
            </h3>
          </div>
        </div>
        <hr />
        <div className='analysis-wrapper'>
          {section.map((item, j) => (
            <div
              className='analysis-data-container'
              key={j}
            >
              <div className='number'>{j + 1}</div>
              <div className='analysis-content'>
                <h2 className='content_para fw-6'>{item.title}</h2>
                <p className='content_para'>{item.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BusinessAnalysis;
BusinessAnalysis.js;
