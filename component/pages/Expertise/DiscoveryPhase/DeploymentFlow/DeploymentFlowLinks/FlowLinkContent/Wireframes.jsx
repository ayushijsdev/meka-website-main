import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
function Deployment() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Wireframes</h1>
        <p>
          We use a number of wireframes to produce a visual blueprint of the
          product. We can test and validate concepts before any design work
          starts thanks to these straightforward layouts that show the main
          structure, navigation, and user flow. This process provides a clear
          and agreed-upon foundation, saving time and resources.
        </p>
      </div>

      <div className='contentregarding-staff'>
        <h1>Staff</h1>
        <ul>
          <li>UI/UX Designers</li>
          <li>Business Analyst</li>
          <li>Solution Architect</li>
          <li>QA engineer</li>
        </ul>
        <Buttons
          explorebtn={true}
          explorebtnName='Book a Consultation '
        />
      </div>
    </div>
  );
}

export default Deployment;
