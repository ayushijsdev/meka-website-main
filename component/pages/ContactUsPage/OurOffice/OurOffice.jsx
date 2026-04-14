import React from 'react';
import './OurOffice.scss';
function OurOffice() {
  return (
    <div className='ourofc-container'>
      <div className='ourofc-info-container'>
        <h1 className='sub_header_font fw-6'>Our Offices</h1>
        <p className='content_para fw-4'>
          We’re located in Ahmedabad, and you’re more than welcome to visit us
          at your convenience to meet our team in person.
        </p>
      </div>
      <div className='ourofc-address'>
        <div className='address-continer'>
          {/* <h3 className='content_para fw-6'>Ahmedabad, Gujarat</h3> */}
          <p className='content_para fw-4'>
            813-814, 8th Floor, B-Block, Shilp Corporate Park, Rajpath Rangoli
            Rd, PRL Colony, Thaltej, Ahmedabad, Gujarat 380054
          </p>
        </div>
        <div className='phone'>
          <h3 className='content_para fw-6'>Phone</h3>
          <p className='content_para fw-4'>+91 73056 62131</p>
          <p className='content_para fw-4'>+91 87545 61554</p>
        </div>
      </div>
    </div>
  );
}

export default OurOffice;
