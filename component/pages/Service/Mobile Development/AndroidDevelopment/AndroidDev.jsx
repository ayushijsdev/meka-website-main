import React from 'react';
import AppCost from '../IosDevelopment/AppCost/AppCost';

import AndroidAppBuild from './AndroidBuild/AndroidAppBuild';
import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { androidFqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import ServicesHeroSection from '../../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import { androiddatas } from '../../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import { androiddata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import BlogSection from '../../../../ReUsableComponents/BlogSection/BlogSection';
import './AndroidDev.scss';
import { AndroidDevTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import TitleBar from './../../../../ReUsableComponents/TitleBar/TitleBar';
import AdvancedIoSAppContent from '../IosDevelopment/AdvancedIoSAppContent/AdvancedIoSAppContent';
import {
  AdvanceAndroidAppContent,
  AdvanceIoSAppContent,
} from '../../../../../component/ReUsableComponents/AdvanceTechnology/AdvanceTech';
import { CaseStudyContent } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import {
  AndroidAppBuildItems,
  AndroidDetails,
  AndroidTabs,
} from 'component/ReUsableComponents/AppBuildSection/AppBuildSection';
import IoSBuild from 'component/ReUsableComponents/IoSBuild/IoSBuild';
import TechStack from '../../../../ReUsableComponents/TechStack/TechStack';
import { techData } from 'component/ReUsableComponents/TechStack/TechStackData';

const AndroidDev = () => {
  return (
    <div>
      <TitleBar
        heroSection={AndroidDevTitleDetails}
        extraClassName='android-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='android-container'>
        {androiddatas.map((data, i) => (
          <ServicesHeroSection
            {...data}
            key={i}
          />
        ))}
        <IoSBuild
          title='Build Android applications for diverse objectives'
          info='When it comes to application design, our software engineers pay meticulous attention to detail, carefully considering every aspect of the operating system. They prioritize compatibility with all Android versions and devices, guaranteeing your users receive an exceptional final product.'
        />
        <AndroidAppBuild
          AndroidAppBuildItems={AndroidAppBuildItems}
          AndroidTabs={AndroidTabs}
          AndroidDetails={AndroidDetails}
          isButton={true}
        />
        {/* <AppCost className='appcost-extra' /> */}

        <AdvancedIoSAppContent
          componentInfo={AdvanceAndroidAppContent}
          islist={true}
          title='Cutting-edge technologies for Android app development'
          detail='We prioritize the finest user experience in your final product, unrestricted by functional constraints, utilizing tools and services accordingly.'
        />

        {/* <FeatureDev
          componentInfo={CaseStudyContent}
          isFrom={true}
          showList={true}
          isLearn={true}
          listStyle='none'
          title='Case Studies of Successfully Delivered Android Projects'
          extraclass='featuredev'
        /> */}

        <TechStack
          techData={techData}
          heading='Android app technology stack we use'
          info='Our Android developers are committed to staying ahead of the curve, refining their skills to offer market-leading software solutions.'
        />
        {/* <BlogSection
          data={androiddata}
          header='Android app development insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Questions you may have'
          info='Discover more about our Android development workflow.'
          fqa={androidFqa}
        />
      </div>
    </div>
  );
};

export default AndroidDev;
