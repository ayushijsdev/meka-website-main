import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import Link from 'next/link';
function FirstContent() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Feature breakdown list</h1>
        <p>
          We start by carefully breaking down your high-level project concept
          into a detailed feature list. This process includes collaborative
          workshops with your team to clarify each component. By doing this, we
          make sure that no important detail is missed. This is the critical
          first step in project planning and development.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>
        <ul>
          <li>Project Manager</li>
          <li>Solution Architect</li>
          <li>Business Analyst</li>
        </ul>
        <Link
          href='https://calendly.com/hirenkhira'
          target='_blank'
        >
          <Buttons
            explorebtn={true}
            explorebtnName='Book a Consultation '
          />
        </Link>
      </div>
    </div>
  );
}

export default FirstContent;
