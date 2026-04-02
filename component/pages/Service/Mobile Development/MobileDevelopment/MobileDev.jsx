/* eslint-disable react/jsx-key */
import React from 'react';
import IoSAndroidDevSection from './IoSAndroidDev/IoSAndroidDevSection';
// import AppCost from './AppCost/AppCost';
import FeatureDev from '../../../../ReUsableComponents/FeatureDev/FeatureDev';
import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { mobilefqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import ServicesHeroSection from '../../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import { mobilesdatas } from '../../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import BlogSection from '../../../../ReUsableComponents/BlogSection/BlogSection';
import { mobiledata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import { MobDevTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import './MobileDev.scss';
import TitleBar from '../../../../ReUsableComponents/TitleBar/TitleBar';
import BookConsultaionSection from '../../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { mobilebuildproject } from '../../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import { CaseStudyContent } from '../../../../ReUsableComponents/FeatureDev/CaseStudiesData';
import MobileAppBuild from './MobileAppBuild/MobileAppBuild';
import {
  MobileDevBuildItems,
  MobileDevBuildTab,
  MobileDevDetails,
} from 'component/ReUsableComponents/AppBuildSection/AppBuildSection';
import TechStack from 'component/ReUsableComponents/TechStack/TechStack';
import { techDataMobile } from 'component/ReUsableComponents/TechStack/TechStackData';

const MobileDev = () => {
  return (
    <>
      <TitleBar
        heroSection={MobDevTitleDetails}
        extraClassName='mobile-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='mobile-container'>
        {mobilesdatas.map((data, i) => (
          <ServicesHeroSection
            {...data}
            key={i}
          />
        ))}
        <IoSAndroidDevSection />
        <MobileAppBuild
          MobileDevBuildItems={MobileDevBuildItems}
          MobileDevBuildTab={MobileDevBuildTab}
          isButton={false}
          MobileDevDetails={MobileDevDetails}
        />
        {mobilebuildproject.map((data, i) => (
          <BookConsultaionSection
            {...data}
            key={i}
          />
        ))}
        {/* <FeatureDev
          componentInfo={CaseStudyContent}
          isFrom={true}
          showList={false}
          isLearn={true}
          title='Featured Mobile Development Projects'
          extraclass='featuredev'
        /> */}

        <TechStack
          techData={techDataMobile}
          heading='Custom Mobile App Development Tech Stack'
          info='Staying abreast of tech advancements, our iOS developers refine their skills to provide software solutions in a fast-evolving market.'
        />
        {/* <BlogSection
          data={mobiledata}
          header='Mobile app development insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info='Discover more about our mobile app development workflow.'
          fqa={mobilefqa}
        />
      </div>
    </>
  );
};

export default MobileDev;
