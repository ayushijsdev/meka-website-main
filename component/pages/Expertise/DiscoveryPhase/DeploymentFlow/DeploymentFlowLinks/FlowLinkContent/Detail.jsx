import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function Support() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Detailed estimation</h1>
        <p>
          We offer an accurate and thorough final estimate once the
          specification and wireframes are complete. This document clearly
          breaks down each phase of the project and details the precise costs
          and schedule. It provides you with a complete overview of the project
          milestones and investment.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>UI/UX Designers</li>
          <li>Software Engineers</li>
          <li>Solution Architect</li>
          <li>Business Analyst</li>
          <li>Sales Manager</li>
        </ul>
        <Buttons
          explorebtn={true}
          explorebtnName='Book a Consultation '
        />
      </div>
    </div>
  );
}

export default Support;
