import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

function DescoveryPhase() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Rough estimation</h1>
        <p>
          We offer a preliminary, high-level estimate of the project's budget
          and schedule based on the initial feature breakdown. This initial
          projection aids in strategic planning by providing an early
          understanding of the project's potential scale. It enables you to make
          informed decisions regarding feature prioritization and budget
          allocation.
        </p>
      </div>

      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>Sales Manager</li>
          <li>Business Analyst</li>
          <li>UI/UX Designers</li>
          <li>Software Engineers</li>
          <li>QA Engineers</li>
          <li>Solution Architect</li>
        </ul>

        <Buttons
          explorebtn={true}
          explorebtnName='Book a Consultation '
        />
      </div>
    </div>
  );
}

export default DescoveryPhase;
