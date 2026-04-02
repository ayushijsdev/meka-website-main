import React from 'react';
import './TechChallenge.scss';
import Buttons from '../Buttons/Buttons';
import Link from 'next/link';

const TechChallenge = ({ ServicePageTechChallenge }) => {
  return (
    <div>
      <div>
        {ServicePageTechChallenge.map((item, i) => (
          <div
            key={i}
            className='techChallengeContainer'
          >
            <h2 className='sub_header_font'>{item.heading}</h2>
            <p className='content_para'>{item.info}</p>
            <Link
              href='/contactus'
              target='_blank'
            >
              <Buttons
                whiteButton={true}
                buttonWhiteName={item.button}
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechChallenge;
