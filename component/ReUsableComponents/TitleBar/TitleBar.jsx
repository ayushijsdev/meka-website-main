import React, { Children } from 'react';
import Header from './Header/Header';
import HeroSection from './HeroSection/HeroSection';
import './TitleBar.scss';

const TitleBar = ({
  heroSection,
  extraClassName,
  isFromArrow,
  isToArrow,
  isImage,
  image,
  isContent,
  isInfo,
  style,
  isButton,
  about,
  isAboutcontent,
  heroclassname,
  ifloaction,
  herocontentclassname,
  extraheading,
  imgclassName,
  herosecWrapperClassName,
  herocontentclassnameDetail,
}) => {
  return (
    <div
      className={`TitleBarContainer${
        extraClassName ? ` ${extraClassName}` : ''
      }`}
    >
      <Header />
      <HeroSection
        // key={i}
        // isFromArrow={isFromArrow}
        isToArrow={isToArrow}
        isImage={isImage}
        image={image}
        isContent={isContent}
        isInfo={isInfo}
        style={style}
        isButton={isButton}
        about={about}
        isAboutcontent={isAboutcontent}
        heroclassname={heroclassname}
        ifloaction={ifloaction}
        herocontentclassname={herocontentclassname}
        extraheading={extraheading}
        {...heroSection}
        imgclassName={imgclassName}
        herosecWrapperClassName={herosecWrapperClassName}
        herocontentclassnameDetail={herocontentclassnameDetail}
      />
    </div>
  );
};

export default TitleBar;
