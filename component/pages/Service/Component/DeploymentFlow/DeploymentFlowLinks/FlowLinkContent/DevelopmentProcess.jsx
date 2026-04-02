import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function DevelopmentProcess() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Programming Phase</h1>
        <p>
          This is where the magic happens. Our developers initiate the
          implementation of features. Depending on the project, you get to
          collaborate with various tech experts, such as iOS, Android, or web
          developers (front and/or back). We adhere to a time-bound delivery
          plan. With a pre-determined periods, the development team commits to
          completing a discussed amount of work.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>Software Developers</li>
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
