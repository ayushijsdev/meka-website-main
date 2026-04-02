import React, { useState } from 'react';
import './PhaseDeliverables.scss';
import BusinessAnalysis from './BusinessAnalysis/BusinessAnalysis';
import { analysisdata, headers } from './DeliverablesData';

function PhaseDeliverables({ btns }) {
  const [selectedStack, setSelectedStack] = useState(0);

  return (
    <div>
      <div className='phase-deliverables-wrapper'>
        <div className='deliverables-header-wrapper'>
          <h1 className='sub_header_font fw-6'>Discovery phase deliverables</h1>
          <p className='content_para'>
            Documents that describe the project requirements and tech aspects of
            the development
          </p>
          <div className='btn-container'>
            {btns.map((item, index) => (
              <button
                key={index}
                className={`content_para ${
                  selectedStack === index ? 'active' : ''
                }`}
                onClick={() => setSelectedStack(index)}
              >
                {item.btn}
              </button>
            ))}
          </div>
        </div>
        <BusinessAnalysis
          sectionIndex={selectedStack}
          analysisdata={analysisdata}
          headers={headers}
          setSelectedStack={setSelectedStack}
        />
      </div>
    </div>
  );
}

export default PhaseDeliverables;
