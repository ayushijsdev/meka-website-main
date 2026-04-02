import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function DescoveryPhase() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Project Inception</h1>
        <p>
          In this phase, we aim to understand your requirements, encompassing
          the platforms you wish to cover, the features to include, and any
          third-party services to integrate (such as Stripe, UPI, or Google
          Maps). Collaborating with a Solution Architect, we then design the
          architecture from the ground, ensuring alignment with your goals right
          from the beginning.
        </p>
      </div>

      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>Sales Manager</li>
          <li>Business Analyst</li>
          <li>Project Manager</li>
          <li>Solution Architect</li>
          <li>QA Engineers</li>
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
