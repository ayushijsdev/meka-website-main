import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
function Deployment() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Go-Live Phase</h1>
        <p>
          Before project launch, our QA engineers conduct thorough regression
          testing to guarantee flawless functionality. We assist with the app
          release on platforms like AppStore and/or Google Play. For web
          projects, we transition to the live server on the release day. Once
          you are satisfied, the entire project materials are handed over to
          you, marking the successful completion of the project.
        </p>
      </div>

      <div className='contentregarding-staff'>
        <h1>Staff</h1>
        <ul>
          <li>Project Manager</li>
          <li>Software Developers</li>
          <li>QA engineers</li>
          <li>DevOps</li>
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
