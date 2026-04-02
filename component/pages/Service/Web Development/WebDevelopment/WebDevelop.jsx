import React from 'react';
import WebSiteApp from './WebSiteAPP/webSiteApp';
import './WebDevelop.scss';

import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { webFqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import { webdevsdatas } from '../../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import ServicesHeroSection from '../../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import BlogSection from '../../../../ReUsableComponents/BlogSection/BlogSection';
import { webdata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import { WebDevTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import TitleBar from '../../../../ReUsableComponents/TitleBar/TitleBar';
import BookConsultaionSection from '../../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { webbuildproject } from '../../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';

import AdvancedIoSAppContent from '../../Mobile Development/IosDevelopment/AdvancedIoSAppContent/AdvancedIoSAppContent';
import { AdvancewebAppContent } from '../../../../../component/ReUsableComponents/AdvanceTechnology/AdvanceTech';
import { CaseStudyContent } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import MobileAppBuild from 'component/pages/Service/Mobile Development/MobileDevelopment/MobileAppBuild/MobileAppBuild';
import TechStack from 'component/ReUsableComponents/TechStack/TechStack';
import {
  WebCustomDetails,
  WebDevDetails,
  WebDevTabs,
} from '../../../../ReUsableComponents/AppBuildSection/AppBuildSection';
import { techDataWeb } from 'component/ReUsableComponents/TechStack/TechStackData';

const WebDevelop = () => {
  return (
    <>
      <TitleBar
        heroSection={WebDevTitleDetails}
        extraClassName='mobile-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='webpage-container'>
        {webdevsdatas.map((data, i) => (
          <ServicesHeroSection
            key={i}
            {...data}
          />
        ))}
        <WebSiteApp />

        <MobileAppBuild
          MobileDevBuildItems={WebCustomDetails}
          MobileDevBuildTab={WebDevTabs}
          isButton={true}
          MobileDevDetails={WebDevDetails}
        />
        {webbuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}

        {/* <FeatureDev
          componentInfo={CaseStudyContent}
          isFrom={true}
          showList={false}
          isLearn={false}
          extraclass='featuredev'
          listStyle='none'
          title='MVP delivery overview'
          detail='See the results of MVP development we’ve done for one of our clients to build a mobile app for Android and iOS.'
        /> */}

        <TechStack
          techData={techDataWeb}
          heading='Cutting-edge technologies for web applications'
          info='We excel in building responsive web applications and websites, integrating state-of-the-art technologies to elevate your business.'
        />
        <AdvancedIoSAppContent
          componentInfo={AdvancewebAppContent}
          islist={true}
          title='Innovative Solutions for Sophisticated Web Applications'
          detail='Without limiting your functional requirements, we use tools and services that ensure the best user experience in your final product.'
        />
        {/* <BlogSection
          data={webdata}
          header='Web development insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info='Discover more about our approach to web development processes.'
          fqa={webFqa}
        />
      </div>
    </>
  );
};

export default WebDevelop;
