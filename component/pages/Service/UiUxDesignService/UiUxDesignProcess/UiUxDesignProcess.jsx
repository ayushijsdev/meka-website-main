import React from 'react';
import './UiUxDesignProcess.scss';
import ProcessOfDesign from './ProcessOfDesign/ProcessOfDesign';
import { processinfo } from './processInfodata';
function UiUxDesignProcess() {
  return (
    <div>
      <div className='Uiuxdeginprocess-wrapper'>
        <h2 className='sub_header_font fw-6'>Our approach to UI/UX design</h2>
        {processinfo.map((data, index) => (
          <ProcessOfDesign
            key={index}
            {...data}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default UiUxDesignProcess;
