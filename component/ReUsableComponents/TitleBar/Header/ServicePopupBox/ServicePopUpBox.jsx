import React from 'react';
import './ServicePopupBox.scss';
import { FaAndroid, FaApple, FaEdge, FaReact } from 'react-icons/fa';
import { HiServer } from 'react-icons/hi';
import { BiLogoFlutter } from 'react-icons/bi';
import Link from 'next/link';

function ServicePopUpBox({ setShowPopup }) {
  return (
    <>
      <div
        className='servicepopupbox-container'
        onMouseLeave={() => setShowPopup('')}
      >
        <div className='technologies'>
          <div className='mobile-development'>
            <Link href='/mobile-dev'>
              <h2>Mobile Development</h2>
            </Link>
            <Link href='/Ios-dev'>
              <div className='subtechA'>
                <FaApple className='icon' />
                <div className='detailofsubtask'>
                  <h3>IOS App Development</h3>
                  <p>Native Swift apps for all Apple devices</p>
                </div>
              </div>
            </Link>
            <Link href='/Android-dev'>
              <div className='subtechA'>
                <FaAndroid className='icon' />
                <div className='detailofsubtask'>
                  <h3>Android App Development</h3>
                  <p>Build native apps for android with Kotlin</p>
                </div>
              </div>
            </Link>
          </div>

          <div className='mobile-development'>
            <Link href='web-dev'>
              <h2>Web Development</h2>
            </Link>
            <Link href='/frontend-dev'>
              <div className='subtechA'>
                <FaEdge className='icon' />
                <div className='detailofsubtask'>
                  <h3>Front-end Development</h3>
                  <p>User-centric software with smooth UI</p>
                </div>
              </div>
            </Link>
            <Link href='/backend-page'>
              <div className='subtechA'>
                <HiServer className='icon' />
                <div className='detailofsubtask'>
                  <h3>Back-end Development</h3>
                  <p>Robust and secure server-side solutions</p>
                </div>
              </div>
            </Link>
          </div>

          <div className='mobile-development'>
            <Link href='/crossplatform-page'>
              <h2>Cross-Platform Development</h2>
            </Link>
            <Link href='/flutter-page'>
              <div className='subtechA'>
                <BiLogoFlutter className='icon' />
                <div className='detailofsubtask'>
                  <h3>Flutter App Development</h3>
                  <p>Dart-based cross-platform development</p>
                </div>
              </div>
            </Link>
            <Link href='/reactnative-page'>
              <div className='subtechA'>
                <FaReact className='icon' />
                <div className='detailofsubtask'>
                  <h3>React-native App Development</h3>
                  <p>Building apps using JavaScript framework</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
        <div className='bottompart'>
          <Link href='/dedicate-dev'>
            <div className='bottom-title'>
              <h3>Dedicated Team</h3>
              <p>Experienced tech staff to extend a team</p>
            </div>
          </Link>
          <Link href='/costsaving-dev'>
            <div className='bottom-title'>
              <h3>DevOps Services</h3>
              <p>Security, Automation, Cloud Consulting</p>
            </div>
          </Link>
          <Link href='/uiux-page'>
            <div className='bottom-title'>
              <h3>UI/UX Design</h3>
              <p>Material and HIG design for all platforms</p>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}

export default ServicePopUpBox;
