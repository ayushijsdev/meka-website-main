import React from 'react';
import './CustomerSoftwareSolution.scss';
import { CustomerSoftItems } from './ServicePageCustomerSoftwaredata';
import { FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

const CustomerSoftwareSolution = () => {
  return (
    <div className='container'>
      <div className='SoftSolnContainer'>
        <h2 className='sub_header_font '>
          Our Made-to-Order Software Solutions
        </h2>
        <p className='content_para '>
          Discover, deploy, and thrive – our team is committed to supporting you
          at every stage of the software development life-cycle.
        </p>
      </div>

      {CustomerSoftItems?.map((item, index) => (
        <div key={index}>
          <div className='SolutionContainer'>
            <img
              src={item.image}
              alt='mobDev'
            />
            <div className='SolutionContent'>
              <h3 className='sub_part_header'>{item.heading}</h3>
              <p className='content_para'>{item.information}</p>
              <div>
                <Link href={`${item.href1}`}>
                  <p
                    className={`content_para ${
                      item.shouldUnderline ? 'underline' : ''
                    }`}
                  >
                    {item.techDev1}
                  </p>
                </Link>
                <Link href={`${item.href2}`}>
                  <p
                    className={`content_para ${
                      item.shouldUnderline2 ? 'underline' : ''
                    }`}
                  >
                    {item.techDev2}
                  </p>
                </Link>
                <Link href={`${item.href3}`}>
                  <p
                    className={`content_para ${
                      item.shouldUnderline3 ? 'underline' : ''
                    }`}
                  >
                    {item.techDev3}
                  </p>
                </Link>
              </div>
              {item.isbutton && (
                <Link href={`${item.discoverMoreLink}`}>
                  <Buttons
                    explorebtn={true}
                    explorebtnName='Discover More'
                  />
                </Link>
              )}
            </div>
          </div>

          {/* tablet view */}
          <div className='SolutionContainerTabletView'>
            <div className='solution-tablet-container'>
              <div className='tablet-img'>
                <img
                  src={item.image}
                  alt='mobDev'
                />
              </div>
              <div className='tablet-solution-text-wrapper'>
                <h3 className='footer-detail-color sub_part_header '>
                  {item.heading}
                </h3>
                <p className=' content_para sub_head_color'>
                  {item.information}
                </p>
              </div>
            </div>
            <div>
              <div className='pages-wrapper'>
                <Link href={`${item.href1}`}>
                  <p
                    className={`content_para ${
                      item.shouldUnderline ? 'underline' : ''
                    }`}
                  >
                    {item.techDev1}
                  </p>
                </Link>
                <Link href={`${item.href2}`}>
                  <p
                    className={`content_para ${
                      item.shouldUnderline2 ? 'underline' : ''
                    }`}
                  >
                    {item.techDev2}
                  </p>
                </Link>
                <Link href={`${item.href3}`}>
                  <p
                    className={`content_para ${
                      item.shouldUnderline3 ? 'underline' : ''
                    }`}
                  >
                    {item.techDev3}
                  </p>
                </Link>
              </div>
              {item.isbutton && (
                <Buttons
                  explorebtn={true}
                  explorebtnName='Explore more'
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CustomerSoftwareSolution;
