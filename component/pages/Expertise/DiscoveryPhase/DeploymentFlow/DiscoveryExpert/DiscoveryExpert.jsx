import React from 'react';
import './DiscoveryExpert.scss';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import Link from 'next/link';
function DiscoveryExpert() {
  return (
    <>
      <div className='discovery-expert-wrapper'>
        <div className='left-side'>
          <h1 className='sub_header_font fw-6'>
            Ready to Start With Our Discovery Team Experts?
          </h1>
          <div className='btn-info'>
            <Link
              href='/contactus'
              target='_blank'
            >
              <Buttons
                whiteButton={true}
                buttonWhiteName='Get a consultation'
              />
            </Link>
            <h2 className='content_para fw-4'>
              Other Mekanism experts are engaged in the process if additional
              expertise is needed.
            </h2>
          </div>
        </div>
        <div className='right-side'>
          <p className='content_para'>
            A team of experts creates a detailed project blueprint during
            Discovery. Our team works hard to lay a solid foundation for
            successful development.
          </p>
          <ul>
            <li className='content_para'>Business Analyst</li>
            <li className='content_para'>Solution Architect</li>
            <li className='content_para'>UI/UX designer</li>
            <li className='content_para'>Project Manager</li>
          </ul>
        </div>
      </div>
      {/* tablet-view */}
      <div className='discovery-expert-tablet-wrapper'>
        <div className='expert-container'>
          <h1 className='sub_header_font fw-6'>
            Ready to Start With Our Discovery Team Experts?
          </h1>
          <p className='content_para'>
            A team of experts creates a detailed project blueprint during
            Discovery. Our team works hard to lay a solid foundation for
            successful development.
          </p>
          <ul>
            <li className='content_para'>Business Analyst</li>
            <li className='content_para'>Solution Architect</li>
            <li className='content_para'>UI/UX designer</li>
            <li className='content_para'>Project Manager</li>
          </ul>
          <div className='btn-info'>
            <Buttons
              whiteButton={true}
              buttonWhiteName='Get a consultation'
            />
            <h2 className='content_para fw-4'>
              Other Mekanism experts are engaged in the process if additional
              expertise is needed.
            </h2>
          </div>
        </div>
      </div>
    </>
  );
}

export default DiscoveryExpert;
