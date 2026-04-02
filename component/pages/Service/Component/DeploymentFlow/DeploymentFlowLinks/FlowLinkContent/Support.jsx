import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

function Support() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Ongoing Support</h1>
        <p>
          Our collaboration extends beyond the go-live stage. We remain
          committed to refining your software by incorporating various tweaks
          based on user feedback. Additionally, we provide ongoing maintenance
          to enhance your solution with improvements and new features. Project
          maintenance encompasses bug fixing, stability and performance
          improvements, and code optimization to ensure a seamless and optimized
          software experience.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>Project Manager</li>
          <li>Developers</li>
          <li>QA engineers</li>
          <li>DevOps engineers</li>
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
