import React from 'react';
import './VisitSection.scss';
import SocialMedia from './SocialMedia/SocialMedia';
function CometoVisitUs() {
  return (
    <>
      <div>
        <div className='cometovisit-us-wrapper'>
          <div className='visitus-leftside'>
            <h2 className='sub_header_font  fw-6'>Come to Visit us</h2>
            <p className='content_para fw-4'>
              We’re located in Ahmedabad, and you’re more than welcome to visit
              us at your convenience to meet our team in person.
            </p>
          </div>
          <div className='visitus-rightside'>
            <img src='images/india.png' />
            <div className='detail-ofc'>
              <h className='sub_part_header fw-6'>Ahmedabad, India</h>
              <p className='content_para fw-4'>
                813-814, 8th Floor, B-Block, Shilp Corporate Park, Rajpath
                Rangoli Rd, PRL Colony, Thaltej, Ahmedabad, Gujarat 380054
              </p>
            </div>
            <div className='detail-ofc'>
              <h2 className='sub_part_header fw-6'>Phone</h2>
              <p className='content_para fw-4'>+91 73056 62131</p>
              <p className='content_para fw-4'>+91 87545 61554</p>
            </div>
          </div>
        </div>
        <SocialMedia />
      </div>
    </>
  );
}

export default CometoVisitUs;
