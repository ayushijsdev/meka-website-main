import React from 'react';
import './Flutter.scss';
import ServicesHeroSection from '../../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import { flutterdatas } from '../../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import ReducedCostSection from './../../../../ReUsableComponents/ReducedCostSection/ReducedCostSection';
import ProjectBuiltSection from './ProjectBuiltSection/ProjectBuiltSection';

import BlogSection from '../../../../ReUsableComponents/BlogSection/BlogSection';
import { flutterdata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { flutterFqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import ExperienceWithFlutter from './ExperienceWithFlutter/ExperienceWithFlutter';
import DoingMath from './DoingMath/DoingMath';
import { flutterTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import { fluttercost } from '../../../../../component/ReUsableComponents/ReducedCostSection/reducecost';
import { flutterprojectbuilt } from '../../../../../common/projectbuilt';
import TitleBar from './../../../../ReUsableComponents/TitleBar/TitleBar';
import ReliableDevopsService from '../../CostSavingDev/ReliableDevopsService/ReliableDevopsService';
import { fluttersdata } from '../../../../../common/reliabledevops';
import BookConsultaionSection from '../../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { flutterproject } from '../../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
function Flutter() {
  return (
    <div>
      <TitleBar
        heroSection={flutterTitleDetails}
        extraClassName='flutter-header'
        isFromArrow={true}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />

      <div className='flutter-container'>
        {flutterdatas.map((data, i) => (
          <ServicesHeroSection
            key={i}
            {...data}
          />
        ))}
        <ReducedCostSection
          title='Budget-friendly, two mobile applications'
          detail="With Flutter, a product of Google's SDK, developers can create cross-platform apps from a single codebase."
          cost={fluttercost}
          isImg={true}
        />
        {flutterprojectbuilt.map((data, i) => (
          <ProjectBuiltSection
            key={i}
            {...data}
          />
        ))}

        <ReliableDevopsService
          title='Swiftly launch your product with the help of Flutter'
          detail='Through Flutter, we cut down time to market by promptly launching app updates and releases, offering users a native-like performance.'
          devcontant={fluttersdata}
          listStyle='disc'
          islink={true}
        />
        {/* <DoingMath detail='Discover how Flutter app development services can help you save on app creation for your industry.' /> */}
        {/* <FlutterContactUsSection /> */}
        {/* {flutterproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))} */}
        {/* <ExperienceWithFlutter /> */}
        {/* <BlogSection
          data={flutterdata}
          header='Flutter app development insights'
          title='Latest insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info='Learn more about our Flutter app development workflow.'
          fqa={flutterFqa}
        />
      </div>
    </div>
  );
}

export default Flutter;
