import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
function UiUx() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>UI/UX Design and Development</h1>
        <p>
          Our designers meticulously craft wireframes, develop a comprehensive
          style guide and develop all screens along with their potential
          conditions. After your sign-off, the designer hands over the project
          to our developers. Additionally, we create a detailed style guide,
          with all the essential information that designers and developers may
          require, such as shades, gradients, and fonts composition.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>UI/UX Designers</li>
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

export default UiUx;
