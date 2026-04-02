import React, { useState } from 'react';
import './Navbar.scss';

import { MenuIcon } from '../../../../icons/icons';
import ServicePopUpBox from './ServicePopupBox/ServicePopUpBox';
import TabletviewMenubar from './TabletviewMenubar/TabletviewMenubar';
import HiringButton from './HiringButton/HiringButton';
import ExpertisePopupBox from './ExpertisePopupBox/ExpertisePopupBox';
import Link from 'next/link';
import BlogSecPopupBox from './BlogSecPopupBox/BlogSecPopupBox';
import CompanyPopupBox from './CompanyPopupBox/CompanyPopupBox';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
const Navbar = ({ maxWidth }) => {
  const [showTabletMenu, setShowTabletMenu] = useState(false);
  const [showPopup, setShowPopup] = useState(null);

  const toggleTabletMenu = () => {
    setShowTabletMenu(!showTabletMenu);
  };

  const togglePopup = (popupType) => {
    if (showPopup === popupType) {
      setShowPopup(null);
    } else {
      setShowPopup(popupType);
    }
  };

  return (
    <>
      <div
        className='navbarContainer'
        style={{ maxWidth: maxWidth }}
      >
        <div className='navbarLogoSide'>
          <Link href='/'>
            <img
              src='/images/meka_logo.png'
              alt='brand_logo'
              className='brand_logo'
            />
          </Link>
          <HiringButton />
        </div>
        <div className='navbarContentDetails'>
          <div className='listItems'>
            <div className='navContent'>
              <div className='tringle-container'>
                <Link href='/service'>
                  <p
                    className='content_para service'
                    onMouseEnter={() => togglePopup('service')}
                    // onMouseLeave={() => setShowPopup(null)}
                  >
                    Service
                  </p>
                </Link>
                <div
                  className='tringle'
                  style={{
                    display: showPopup === 'service' ? 'block' : 'none',
                  }}
                ></div>
              </div>
              {/* <div className='tringle-container'>
                <p className='content_para'>Industries</p>
              </div> */}
              <div className='tringle-container'>
                <p
                  className='content_para'
                  onMouseEnter={() => togglePopup('expertise')}
                >
                  Expertise
                </p>
                <div
                  className='tringle'
                  style={{
                    display: showPopup === 'expertise' ? 'block' : 'none',
                  }}
                ></div>
              </div>
              <div className='tringle-container'>
                <p
                  className='content_para'
                  onMouseEnter={() => togglePopup('Company')}
                  // onMouseLeave={() => setShowPopup(null)}
                >
                  About Us
                </p>
                <div
                  className='tringle'
                  style={{
                    display: showPopup === 'Company' ? 'block' : 'none',
                  }}
                ></div>
              </div>
              {/* <Link href='/portfolio'>
                <div className='tringle-container'>
                  <p className='content_para'>Case studies</p>
                </div>
              </Link> */}
              {/* <div className='tringle-container'>
                <p
                  className='content_para'
                  onMouseEnter={() => togglePopup('blog')}
                >
                  Blog
                </p>
                <div
                  className='tringle'
                  style={{
                    display: showPopup === 'blog' ? 'block' : 'none',
                  }}
                ></div>
              </div> */}
              <div>
                <Link href='/contactus'>
                  <Buttons
                    buttonA={true}
                    buttonAname='Contact Us'
                  />
                </Link>
                {showPopup === 'service' && (
                  <div>
                    <ServicePopUpBox setShowPopup={setShowPopup} />
                  </div>
                )}
                {showPopup === 'expertise' && (
                  <div>
                    <ExpertisePopupBox setShowPopup={setShowPopup} />
                  </div>
                )}
                {showPopup === 'blog' && (
                  <div>
                    <BlogSecPopupBox setShowPopup={setShowPopup} />
                  </div>
                )}
                {showPopup === 'Company' && (
                  <div>
                    <CompanyPopupBox setShowPopup={setShowPopup} />
                  </div>
                )}
              </div>
            </div>
          </div>
          <div
            className='MenuIcon'
            onClick={toggleTabletMenu}
          >
            <MenuIcon />
          </div>
        </div>
      </div>
      {showTabletMenu && <TabletviewMenubar onClose={toggleTabletMenu} />}
    </>
  );
};

export default Navbar;
