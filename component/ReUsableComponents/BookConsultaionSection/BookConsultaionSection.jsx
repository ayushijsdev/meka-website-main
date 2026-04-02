import React from 'react';
import './BookConsultaionSection.scss';
import Buttons from '../Buttons/Buttons';
import Link from 'next/link';
function BookConsultaionSection({
  detail,
  question,
  buttonname,
  revert,
  buttonLink,
}) {
  return (
    <>
      <div>
        <div className='bookconsultaion-wrapper'>
          <div
            className='bookconsultaion-text-wrapper'
            style={{ flexDirection: revert }}
          >
            <p className='content_para'>{detail}</p>
            <div className='bookconsultation-rightpart'>
              <h1 className='sub_header_font'>{question}</h1>
              <Link
                href={buttonLink}
                target='_blank'
              >
                <Buttons
                  whiteButton={true}
                  buttonWhiteName={buttonname}
                />
              </Link>
            </div>
          </div>
        </div>
        {/* tabletview */}
        <div className='bookconsultaion-wrapper-tabletview'>
          <div className='bookconsultaion-text-wrapper'>
            {/* <div className='bookconsultation-leftpart'> */}
            <h1 className='sub_header_font'>{question}</h1>
            <p className='content_para'>{detail}</p>
            {/* </div> */}
            <Link href={'/contactus'}>
              <Buttons
                whiteButton={true}
                buttonWhiteName={buttonname}
              />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookConsultaionSection;
