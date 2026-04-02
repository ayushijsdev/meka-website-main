import React from 'react';
import './DescoveryPhase.scss';
import 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function DevelopmentProcess() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Concept creation</h1>
        <p>
          This is the phase where we use a central idea and vision to make your
          idea a reality. We specify the primary features, important user flows,
          and general user experience (UX) of the product. This step ensures the
          product is not only technically sound but also intuitive and valuable
          to the end-user.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>Business Analyst</li>
          <li>UI/UX designers</li>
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

export default DevelopmentProcess;
