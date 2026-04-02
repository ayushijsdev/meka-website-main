import React, { useState } from 'react';
import './TabletviewMenubar.scss';
// import Logo from './../../../../../assets/images/meka_logo.png';
import HiringButton from './../HiringButton/HiringButton';
import { MenuIcon } from 'icons/icons';
import {
  MdCloudDone,
  MdKeyboardArrowUp,
  MdOutlineKeyboardArrowDown,
} from 'react-icons/md';
import {
  FaAndroid,
  FaApple,
  FaCalendar,
  FaEdge,
  FaNodeJs,
  FaReact,
  FaServer,
} from 'react-icons/fa';
import { BiLogoFlutter } from 'react-icons/bi';
import Link from 'next/link';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

function TabletviewMenubar({ onClose }) {
  const [activeSection, setActiveSection] = useState('');

  const handleLinkClick = (section) => {
    setActiveSection((prevSection) => (prevSection === section ? '' : section));
  };

  const handleMenuIconClick = () => {
    onClose();
  };

  const isLinkActive = (section) => {
    return activeSection === section;
  };

  return (
    <div className='tabletview-menubar-wrapper'>
      <div className='tabletview-titlebar'>
        <div className='logo-button'>
          <Link href='/'>
            <img
              src='/images/meka_logo.png'
              alt='logo'
              className='logo'
            />
          </Link>
          <HiringButton className='hirindbutton' />
        </div>
        <div
          className='MenuIcon'
          onClick={handleMenuIconClick}
        >
          <MenuIcon />
        </div>
      </div>
      <div className='bottompart-tableview-menu'>
        <div
          className={`link-name ${isLinkActive('service') ? 'active' : ''}`}
          onClick={() => handleLinkClick('service')}
        >
          <Link href='service'>
            <h3>Service</h3>
          </Link>
          {isLinkActive('service') ? (
            <MdKeyboardArrowUp className='icon' />
          ) : (
            <MdOutlineKeyboardArrowDown className='icon' />
          )}
        </div>

        {isLinkActive('service') && (
          <div className='link-content'>
            <div className='link-contents'>
              <Link href='mobile-dev'>
                <h3>Mobile Development</h3>
              </Link>
              <Link href='Ios-dev'>
                <div className='subcontent'>
                  <FaApple className='techicon' />
                  <h2>IOS App Development</h2>
                </div>
              </Link>
              <Link href='Android-dev'>
                <div className='subcontent'>
                  <FaAndroid className='techicon' />
                  <h2>Android App Development</h2>
                </div>
              </Link>
            </div>
            <div className='link-contents'>
              <Link href='web-dev'>
                <h3>Web Development</h3>
              </Link>
              <Link href='frontend-dev'>
                <div className='subcontent'>
                  <FaEdge className='techicon' />
                  <h2>Front-end Development</h2>
                </div>
              </Link>
              <Link href='backend-page'>
                <div className='subcontent'>
                  <FaServer className='techicon' />
                  <h2>Back-end Development</h2>
                </div>
              </Link>
            </div>
            <div className='link-contents'>
              <Link href='crossplatform-page'>
                <h3>Cross-platform Development</h3>
              </Link>
              <Link href='flutter-page'>
                <div className='subcontent'>
                  <BiLogoFlutter className='techicon' />
                  <h2>Flutter App Development</h2>
                </div>
              </Link>
              <Link href='reactnative-page'>
                <div className='subcontent'>
                  <FaReact className='techicon' />
                  <h2>React Native App Development</h2>
                </div>
              </Link>
            </div>
          </div>
        )}

        {/* <div className='link-name '>
          <h3>Industries</h3>
        </div> */}
        {isLinkActive('industries') && <div className='link-content'></div>}

        <div
          className={`link-name ${isLinkActive('expertise') ? 'active' : ''}`}
          onClick={() => handleLinkClick('expertise')}
        >
          <h3>Expertise</h3>
          {isLinkActive('expertise') ? (
            <MdKeyboardArrowUp className='icon' />
          ) : (
            <MdOutlineKeyboardArrowDown className='icon' />
          )}
        </div>
        {isLinkActive('expertise') && (
          <div className='link-content'>
            <div className='link-contents'>
              <h4>Business Digitalization</h4>
              <Link href='crm-page'>
                <div className='subcontent'>
                  <FaCalendar className='techicon' />
                  <h2>CRM Systems</h2>
                </div>
              </Link>
              <Link href='hrm-page'>
                <div className='subcontent'>
                  <FaCalendar className='techicon' />
                  <h2>HRM System</h2>
                </div>
              </Link>
              <Link href='erp-page'>
                <div className='subcontent'>
                  <FaCalendar className='techicon' />
                  <h2>ERP System</h2>
                </div>
              </Link>
              <Link href='IT-page'>
                <div className='subcontent'>
                  <MdCloudDone className='techicon' />
                  <h2>IT Consulting</h2>
                </div>
              </Link>
            </div>

            <div className='link-contents'>
              <h4>Startup Launching</h4>
              <Link href='discovery-phase'>
                <div className='subcontent'>
                  <img src='/images/search.png' />
                  <h2>Discovery Phase</h2>
                </div>
              </Link>
              <Link href='mvp-development'>
                <div className='subcontent'>
                  <img src='/images/mvp.png' />
                  <h2>PoC/MVP Development</h2>
                </div>
              </Link>
              <Link href='uiux-page'>
                <div className='subcontent'>
                  <img src='/images/productdegine.png' />
                  <h2>Product Design</h2>
                </div>
              </Link>
              <Link href='cto'>
                <div className='subcontent'>
                  <img src='/images/cto.png' />
                  <h2>CTO as a Service</h2>
                </div>
              </Link>
            </div>

            <div className='link-contents'>
              <h4>Technology Experts</h4>
              <Link href='hireReact-dev'>
                <div className='subcontent'>
                  <FaReact className='techicon' />
                  <h2>Hire React JS Engineers</h2>
                </div>
              </Link>

              <div className='subcontent'>
                <FaAndroid className='techicon' />
                <h2>Hire Android Engineers</h2>
              </div>
              <Link href='hireflutter-dev'>
                <div className='subcontent'>
                  <BiLogoFlutter className='techicon' />
                  <h2>Hire Flutter Engineers</h2>
                </div>
              </Link>
              <Link href='hirenodejs-dev'>
                <div className='subcontent'>
                  <FaNodeJs className='techicon' />
                  <h2>Hire Node.js Engineers</h2>
                </div>
              </Link>
            </div>
          </div>
        )}

        <div
          className={`link-name ${isLinkActive('company') ? 'active' : ''}`}
          onClick={() => handleLinkClick('company')}
        >
          <h3>About Us</h3>
          {isLinkActive('company') ? (
            <MdKeyboardArrowUp className='icon' />
          ) : (
            <MdOutlineKeyboardArrowDown className='icon' />
          )}
        </div>
        {isLinkActive('company') && (
          <div className='link-content'>
            <Link href='/aboutMeka'>
              <div className='link-techname-icon'>
                <img
                  src='/images/meka.svg'
                  alt='meka'
                />
                <h3 className='content_para fw-6'>About Mekanism</h3>
              </div>
            </Link>
            <Link href='/career'>
              <div className='link-techname-icon'>
                <img
                  src='/images/career.svg'
                  alt='meka'
                />
                <h3 className='content_para fw-6'>Career</h3>
              </div>
            </Link>
            <Link href='/FqaSec'>
              <div className='link-techname-icon'>
                <img
                  src='/images/fqas.svg'
                  alt='meka'
                />
                <h3 className='content_para fw-6'>FAQ</h3>
              </div>
            </Link>
          </div>
        )}
        {/*
        <div className='link-name'>
          <h3>Portfolio</h3>
        </div> */}

        {/* <div
          className={`link-name ${isLinkActive('blog') ? 'active' : ''}`}
          onClick={() => handleLinkClick('blog')}
        >
          <h3>Blog</h3>
          {isLinkActive('blog') ? (
            <MdKeyboardArrowUp className='icon' />
          ) : (
            <MdOutlineKeyboardArrowDown className='icon' />
          )}
        </div> */}
        {isLinkActive('blog') && (
          <div className='link-content'>
            <Link href='/blog'>
              <div className='link-techname-icon'>
                <img
                  src='/images/list.svg'
                  alt='meka'
                />
                <h3 className='content_para fw-6'>Latest</h3>
              </div>
            </Link>

            <div className='link-techname-icon'>
              <img
                src='/images/book1.svg'
                alt='meka'
              />
              <h3 className='content_para fw-6'>Client Guides</h3>
            </div>
            <div className='link-techname-icon'>
              <img
                src='/images/tech.svg'
                alt='meka'
              />
              <h3 className='content_para fw-6'>Tech</h3>
            </div>
            <div className='link-techname-icon'>
              <img
                src='/images/paint.svg'
                alt='meka'
              />
              <h3 className='content_para fw-6'>Design</h3>
            </div>
            <div className='link-techname-icon'>
              <img
                src='/images/briefcase.svg'
                alt='meka'
              />
              <h3 className='content_para fw-6'>Case Studies</h3>
            </div>
            <div className='link-techname-icon'>
              <img
                src='/images/meka.svg'
                alt='meka'
              />
              <h3 className='content_para fw-6'>Mekanism</h3>
            </div>
          </div>
        )}
      </div>
      <div className='button-tabletviewmenu'>
        <Link href='/contactus'>
          <Buttons
            buttonA={true}
            buttonAname='Contact Us'
          />
        </Link>
      </div>
    </div>
  );
}

export default TabletviewMenubar;
