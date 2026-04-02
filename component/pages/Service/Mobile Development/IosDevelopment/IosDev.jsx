/* eslint-disable react/jsx-key */
import React from 'react';
import IoSBuild from 'component/ReUsableComponents/IoSBuild/IoSBuild';
import IoSAppBuild from './IoSAppBuild/IoSAppBuild';
import AppCost from './AppCost/AppCost';
import AdvancedIoSAppContent from './AdvancedIoSAppContent/AdvancedIoSAppContent';
import ServicesHeroSection from '../../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import { iosdatas } from '../../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import BlogSection from '../../../../ReUsableComponents/BlogSection/BlogSection';
import { iosdata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import './IoSDev.scss';
import { IoSDevTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import TitleBar from './../../../../ReUsableComponents/TitleBar/TitleBar';
import { AdvanceIoSAppContent } from '../../../../../component/ReUsableComponents/AdvanceTechnology/AdvanceTech';
import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { iosFqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import { CaseStudyContent } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import TechStack from 'component/ReUsableComponents/TechStack/TechStack';
import { techDataIos } from 'component/ReUsableComponents/TechStack/TechStackData';

const IosDev = () => {
  return (
    <>
      <TitleBar
        heroSection={IoSDevTitleDetails}
        extraClassName='ios-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='ios-container'>
        {iosdatas.map((data, i) => (
          <ServicesHeroSection
            {...data}
            key={i}
          />
        ))}
        <IoSBuild
          title='Develop iOS apps for any requirement'
          info="We embrace new technologies and meticulously test applications across all Apple-supported devices and iOS versions to deliver a product that best meets our clients' expectations."
        />
        <IoSAppBuild />
        {/* <AppCost className='appcost-extra' /> */}
        <AdvancedIoSAppContent
          componentInfo={AdvanceIoSAppContent}
          islist={true}
          title='Tools and frameworks for iOS applications'
          detail='Our approach prioritizes superior user experience in your final product, achieved through the utilization of tools and services without compromising your functional needs.'
        />

        {/* <FeatureDev
          componentInfo={CaseStudyContent}
          isFrom={true}
          showList={false}
          isLearn={false}
          listStyle='none'
          title='Case Studies of Successfully Delivered iOS Projects'
          extraclass='featuredev'
        /> */}

        <TechStack
          techData={techDataIos}
          heading='Tools and technologies utilized for iOS development'
          info='Our iOS app developers stay updated on the newest tech trends and enhance their proficiency to deliver software solutions for a market that evolves swiftly.'
        />
        {/* <BlogSection
          data={iosdata}
          header='iOS app development insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info='Learn more about our iOS app development workflow.'
          fqa={iosFqa}
        />
      </div>
    </>
  );
};

export default IosDev;
