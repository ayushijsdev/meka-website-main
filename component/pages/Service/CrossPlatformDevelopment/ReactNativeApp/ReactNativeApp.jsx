import React from 'react';
import './ReactNativeApp.scss';
import { reactnativeTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import ReducedCostSection from '../../../../ReUsableComponents/ReducedCostSection/ReducedCostSection';
import { reactnativecost } from '../../../../../component/ReUsableComponents/ReducedCostSection/reducecost';
import ProjectBuiltSection from '../FlutterDevelopment/ProjectBuiltSection/ProjectBuiltSection';
import { reactnativeprojectbuilt } from '../../../../../common/projectbuilt';
import DoingMath from './../FlutterDevelopment/DoingMath/DoingMath';
import BlogSection from '../../../../ReUsableComponents/BlogSection/BlogSection';
import { reactdata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { reactFqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import { reactnativebuildproject } from '../../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import TitleBar from '../../../../ReUsableComponents/TitleBar/TitleBar';
import BookConsultaionSection from '../../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import ReliableDevopsService from '../../CostSavingDev/ReliableDevopsService/ReliableDevopsService';
import { fluttersdata } from '../../../../../common/reliabledevops';
function ReactNativeApp() {
  return (
    <div>
      <TitleBar
        heroSection={reactnativeTitleDetails}
        extraClassName='react-native-header'
        isFromArrow={true}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />

      <div className='reactnative-container'>
        <ReducedCostSection
          title='Two Mobile Apps, One Framework'
          detail='Utilizing React Native, developers craft cross-platform mobile apps swiftly and cost-effectively by leveraging a unified codebase'
          cost={reactnativecost}
          isimage={false}
        />
        {reactnativeprojectbuilt.map((data, i) => (
          <ProjectBuiltSection
            key={i}
            {...data}
          />
        ))}
        <ReliableDevopsService
          title='The Advantages of Selecting React Native for Your Mobile App'
          detail='Utilizing React Native for mobile app development presents a strategic approach to delivering applications across multiple platforms, resulting in notable time and cost savings. This translates to accelerated time-to-market, expedited app updates, and an enhanced native-like user interface.'
          devcontant={fluttersdata}
          extraclassname='reactnative-li'
          islink={true}
        />
        {/* <DoingMath detail='Discover how React Native application development services can help you save on app creation' /> */}

        {reactnativebuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}

        {/* <BlogSection
          data={reactdata}
          header='Flutter app development insights'
          title='Latest insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info='Learn more about our React Native development company services, products, and workflow'
          fqa={reactFqa}
        />
      </div>
    </div>
  );
}

export default ReactNativeApp;
