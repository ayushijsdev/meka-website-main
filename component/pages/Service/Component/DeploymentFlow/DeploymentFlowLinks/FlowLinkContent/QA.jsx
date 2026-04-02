import React from 'react';
import './DescoveryPhase.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function QA() {
  return (
    <div className='flowlinkcontent-wrapper'>
      <div className='title-description'>
        <h1>Quality Assurance and Testing</h1>
        <p>
          As our developers implement features through meticulously planned
          sprints, our dedicated QA engineers work concurrently to rigorously
          test the product. Their thorough examination covers both the back end
          and front end, uncovering any potential bugs. Detailed reports are
          then compiled for our software developers, who promptly address and
          rectify identified issues. The involvement of QA engineers persists
          throughout the project until release. We keep our feedback cycles
          short and frequent to avoid undue delays and overlaps of work.
        </p>
      </div>
      <div className='contentregarding-staff'>
        <h1>Staff</h1>

        <ul>
          <li>Software Developers</li>
          <li>QA Engineers </li>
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
