import React from 'react';
import './DeliveryProcess.scss';
import { FaArrowRight } from 'react-icons/fa';
import { workflowcontent } from './DeliveryprocessData';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function DeliveryProcess() {
  return (
    <div className='delivery-process-wrapper'>
      <div className='delivery-process-content-wrapper'>
        <div className='left-side-delivery-process'>
          <div className='delivery-process-text'>
            <h1 className='sub_part_header fw-6'>Delivery processes</h1>
            <p className='content_para fw-4'>
              You are welcome to explore the process of how we get stuff done at
              Mekanism.
            </p>
          </div>
          <div className='btn'>
            <Buttons
              explorebtnName='Explore MORE'
              explorebtn={true}
            />
          </div>
        </div>
        <div className='workflow-wrapper'>
          {workflowcontent.map((item, i) => (
            <div
              className='workflow-content'
              key={i}
            >
              <h3 className='content_para fw-4'>{item.title}</h3>
              <h4 className='sub_part_header fw-4'>{item.para}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DeliveryProcess;
