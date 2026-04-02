import React from 'react';
import './ExpertisePopupBox.scss';
import { FaAndroid, FaCalendar, FaNodeJs, FaReact } from 'react-icons/fa';

import { BiLogoFlutter } from 'react-icons/bi';
import Link from 'next/link';

import { Cto, Done, File, Mvp, ProductDegine, Search } from 'icons/icons';

function ExpertisePopupBox({ setShowPopup }) {
  return (
    <div
      className='expertisepopupbox-wrapper'
      onMouseLeave={() => setShowPopup('')}
    >
      <div className='expertisepopupbox-technologies'>
        <div className='Digitalization-development'>
          <h2 className='sub_part_header fw-4'>Business Digitalization</h2>
          <Link href='crm-page'>
            <div className='subtechA'>
              <File className='icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>CRM Systems</h3>
                <p className='content_para fw-4'>
                  Streamline your business processes
                </p>
              </div>
            </div>
          </Link>
          <Link href='hrm-page'>
            <div className='subtechA'>
              <File className='icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>HRM System</h3>
                <p className='content_para fw-4'>
                  Streamline your business processes
                </p>
              </div>
            </div>
          </Link>
          <Link href='erp-page'>
            <div className='subtechA'>
              <File className='icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>ERP System</h3>
                <p className='content_para fw-4'>
                  Streamline your business processes
                </p>
              </div>
            </div>
          </Link>
          <Link href='/IT-page'>
            <div className='subtechA'>
              <Done className='icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>IT Consulting</h3>
                <p className='content_para fw-4'>
                  Advice to achieve your business objectives
                </p>
              </div>
            </div>
          </Link>
        </div>
        <div className='Digitalization-development'>
          <h2 className='sub_part_header fw-4'>Startup Launching</h2>
          <Link href='/discovery-phase'>
            <div className='subtechA'>
              <Search className='icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>Discovery phase</h3>
                <p className='content_para fw-4'>
                  SRS, UX prototype, SWOT analysis
                </p>
              </div>
            </div>
          </Link>
          <Link href='mvp-development'>
            <div className='subtechA'>
              <Mvp className='icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>PoC/MVP development</h3>
                <p className='content_para fw-4'>
                  Reducing time-to-market with MVP
                </p>
              </div>
            </div>
          </Link>
          <Link href='uiux-page'>
            <div className='subtechA'>
              <ProductDegine className='icon' />

              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>Product design</h3>
                <p className='content_para fw-4'>
                  Distinctive UI/UX for mobile and web
                </p>
              </div>
            </div>
          </Link>
          <Link href='/cto'>
            <div className='subtechA'>
              <Cto className='icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>CTO as a Service</h3>
                <p className='content_para fw-4'>
                  CaaS consulting services for startups
                </p>
              </div>
            </div>
          </Link>
        </div>
        <div className='Digitalization-development'>
          <h2 className='sub_part_header fw-4'>Technology Experts</h2>
          <Link href='/hireReact-dev'>
            <div className='subtechA'>
              <FaReact className='react-icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>Hire React JS Engineers</h3>
                <p className='content_para fw-4'>
                  Stable and scalable frontend solutions
                </p>
              </div>
            </div>
          </Link>
          {/* <div className='subtechA'>
            <FaAndroid className='react-icon' />
            <div className='detailofsubtask'>
              <h3 className='content_para fw-4'>Hire Android Engineers</h3>
              <p className='content_para fw-4'>
                Building apps using JavaScript framework
              </p>
            </div>
          </div> */}
          <Link href='/hireflutter-dev'>
            <div className='subtechA'>
              <BiLogoFlutter className='react-icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>Hire Flutter Engineers</h3>
                <p className='content_para fw-4'>
                  Cost-effective cross-platform approach
                </p>
              </div>
            </div>
          </Link>
          <Link href='/hirenodejs-dev'>
            <div className='subtechA'>
              <FaNodeJs className='react-icon' />
              <div className='detailofsubtask'>
                <h3 className='content_para fw-4'>Hire Node.js Engineers</h3>
                <p className='content_para fw-4'>
                  Profound backend for web and mobile
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ExpertisePopupBox;
