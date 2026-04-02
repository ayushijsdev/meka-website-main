import React from 'react';
import './AboutUs.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import Link from 'next/link';
const AboutUs = () => {
  return (
    <>
      <div className='AboutContainer'>
        <div className='AboutWrapper'>
          <h2 className='sub_header_font'>About us</h2>
          <Link
            href={'/aboutMeka'}
            target='_blank'
          >
            <Buttons
              explorebtn={true}
              explorebtnName='More About Company'
            />
          </Link>
        </div>
        <div className='AboutContent'>
          <div>
            <p className='content_para sub_head_color '>
              We've been dedicated app and web developers, serving as trusted
              partners to clients worldwide in achieving their goals. Our
              extensive industry expertise and unwavering commitment to client
              needs not only contribute tangible business value but also
              guarantee that the digital products we deliver are the perfect fit
              for their unique requirements.
            </p>
            <div>
              <img
                src='/images/HomePageAboutUs/01.png'
                alt='about1'
                className='aboutImageOne'
              />
              <img
                src='/images/HomePageAboutUs/02.png'
                alt='about2'
                className='aboutImageTwo'
              />
            </div>
          </div>
          <div style={{ display: 'flex' }}>
            <img
              src='/images/HomePageAboutUs/03.png'
              alt='about3'
              className='aboutImageThree'
            />
          </div>
        </div>
      </div>

      <div className='AboutContainer-tablet'>
        <div className='AboutWrapper'>
          <h2 className='sub_header_font'>About company</h2>
        </div>
        <div className='AboutContent'>
          <div>
            <p className='content_para sub_head_color para'>
              Mekanism is a custom application development company that has been
              helping clients all over the world to reach their goals since 7.
              Our multi-industry expertise and customer-oriented approach add
              business value and help clients get the digital products best fit
              their needs
            </p>
            <div className='btn-imges'>
              <Buttons
                explorebtn={true}
                explorebtnName='More About Company'
              />
              <div className='aboutus-images'>
                <img
                  src='/images/HomePageAboutUs/01.png'
                  alt='about1'
                  className='aboutImageOne'
                />
                <img
                  src='/images/HomePageAboutUs/02.png'
                  alt='about2'
                  className='aboutImageTwo'
                />
                <img
                  src='/images/HomePageAboutUs/03.png'
                  alt='about3'
                  className='aboutImageThree'
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
