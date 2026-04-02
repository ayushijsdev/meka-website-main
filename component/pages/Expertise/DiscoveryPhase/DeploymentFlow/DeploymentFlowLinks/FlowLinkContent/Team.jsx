import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
function UiUx() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Team composition</h1>
        <p>
          We carefully selected a dedicated project team with the right
          expertise for your needs. This guarantees that a specialist will
          handle all project-related tasks, from development to business
          analysis. We take great care to choose a team of engineers,
          architects, and designers who are well-suited to the particular
          difficulties of the project.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>Sales Manager</li>
          <li>Project Manager</li>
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

export default UiUx;
