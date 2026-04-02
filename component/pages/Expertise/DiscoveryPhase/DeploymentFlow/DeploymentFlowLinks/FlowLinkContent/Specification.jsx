import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function QA() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Specification</h1>
        <p>
          We transform the core concept into a comprehensive and detailed
          specification document. As the team's only source of truth, this
          document lists all of the requirements, both functional and
          non-functional. Our development team uses it as a final guide,
          guaranteeing accuracy and clarity at every turn.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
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

export default QA;
