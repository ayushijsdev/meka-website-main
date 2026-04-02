import React from 'react';
import './HeroSection.scss';
import '../../../../assets/style/CommonClass.scss';
import { BreadCrumArrow } from '../../../../icons/icons';
import { MdDone, MdLocationOn } from 'react-icons/md';
import { HiOutlineOfficeBuilding } from 'react-icons/hi';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import Link from 'next/link';
const HeroSection = ({
  breadCrumOne,
  breadCrumTwo,
  breadCrumThree,
  heading,
  info,
  button,
  image,
  // isFromArrow,
  isToArrow,
  isImage,
  contents,
  isInfo,
  isContent,
  style,
  isButton,
  about,
  isAboutcontent,
  heroclassname,
  ifloaction,
  children,
  herocontentclassname,
  extraheading,
  imgclassName,
  herosecWrapperClassName,
  herocontentclassnameDetail,
}) => {
  if (children) {
    return (
      <div className={`HeroSectionContainer ${herosecWrapperClassName}`}>
        <div className='HeroSectionWrapper'>{children}</div>
      </div>
    );
  }

  return (
    <div className={`HeroSectionContainer ${herosecWrapperClassName}`}>
      <>
        <div className='HeroSectionWrapper'>
          <div className={`HeroContent ${heroclassname}`}>
            <div
              className={
                isImage === true
                  ? `herocontent- -detail-container ${herocontentclassname}`
                  : `herosec-detail-wrapper ${herocontentclassnameDetail}`
              }
            >
              <div className='BreadCrumsSection'>
                <h4
                  className='content_para_info breadcrumone fw-4'
                  style={{ color: '#515151' }}
                >
                  {breadCrumOne}
                </h4>
                {isToArrow && (
                  <div className='from'>
                    <BreadCrumArrow />
                  </div>
                )}
                <h4
                  className='content_para_info breadcometwo fw-4'
                  style={{ color: '#515151' }}
                >
                  {breadCrumTwo}
                </h4>
                {isToArrow && (
                  <div className='from'>
                    <BreadCrumArrow />
                  </div>
                )}
                <h4 className='content_para_info breadcometwo fw-4'>
                  {breadCrumThree}
                </h4>
              </div>
              <h1 className={`header_font ${extraheading}`}>{heading}</h1>

              {isInfo && (
                <p
                  className='content_para'
                  style={{ width: isImage === true ? '95%' : 'unset' }}
                >
                  {info}
                </p>
              )}

              {ifloaction && (
                <div className='location-icons'>
                  <div className='icon'>
                    <MdLocationOn className='i' />
                    <h4 className='content_para fw-4'>Ahmedabad</h4>
                  </div>
                  <div className='icon'>
                    <HiOutlineOfficeBuilding className='i' />
                    <h4 className='content_para fw-4'>Office</h4>
                  </div>
                </div>
              )}
              <div className='li-content-herosec'>
                {isContent && (
                  <>
                    {contents.map((content, i) => (
                      <div
                        className='info-content'
                        key={i}
                      >
                        <MdDone className='i' />
                        <h4 className='content_para fw-4'>{content}</h4>
                      </div>
                    ))}
                  </>
                )}
              </div>
              {isButton && (
                <Link
                  href={
                    breadCrumTwo == 'Career'
                      ? 'https://forms.gle/3cKDEXdrmtQXyPjd8'
                      : '/contactus'
                  }
                  target='_blank'
                >
                  <Buttons
                    buttonA={true}
                    buttonAname={button}
                    buttonAextraclass='contact-us-btn'
                  />
                </Link>
              )}
            </div>
            {isImage && (
              <img
                src={image}
                alt='ArrowIcon'
                className={`${imgclassName}`}
              />
            )}
          </div>
        </div>
        {isAboutcontent && (
          <div className='about-company-content'>
            {about.map((item, i) => (
              <div
                className='about-company-content-wrapper'
                key={i}
              >
                <h3 className='header_font'>{item.number}</h3>
                <h4 className='content_para fw-4'>{item.contentinfo}</h4>
              </div>
            ))}
          </div>
        )}
      </>
    </div>
  );
};

export default HeroSection;
