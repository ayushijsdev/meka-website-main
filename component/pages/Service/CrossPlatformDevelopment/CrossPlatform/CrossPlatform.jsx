import React from 'react';
import './CrossPlatform.scss';
import CrossPlatformServices from '../../../../ReUsableComponents/CrossPlatformServices/CrossPlatformServices';
import FullCycleCrossPlatform from './FullCycleCrossPlatform/FullCycleCrossPlatform';
import AdvantageOfCrossPlatform from './AdvantageOfCrossPlatform/AdvantageOfCrossPlatform';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import BookConsultaionSection from '../../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import BlogSection from '../../../../ReUsableComponents/BlogSection/BlogSection';
import ServicesHeroSection from '../../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import { crossservicedatas } from '../../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { fqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import { crossdata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import { crossTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import TitleBar from './../../../../ReUsableComponents/TitleBar/TitleBar';
import { crossbuildproject } from '../../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import { CrossplatformServices } from '../../../../ReUsableComponents/CrossPlatformServices/CrossPlatformservicesdata';
import { FrontEndCaseStudyData } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import {
  memberdetails,
  detailscontent,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';

function CrossPlatform() {
  return (
    <>
      <TitleBar
        heroSection={crossTitleDetails}
        extraClassName='cross-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />

      <div className='crossplatform-container'>
        {crossservicedatas.map((crossservicedata, i) => (
          <ServicesHeroSection
            key={i}
            {...crossservicedata}
          />
        ))}
        <CrossPlatformServices
          title='Cross-Platform Development Services Available'
          detail='Efficient cross-platform app development services for startups and enterprises, ensuring swift and seamless creation of high-performance mobile products.'
          CrossplatformServices={CrossplatformServices}
        />
        <FullCycleCrossPlatform />
        <AdvantageOfCrossPlatform />

        {/* <FeatureDev
          componentInfo={FrontEndCaseStudyData}
          isFrom={false}
          showList={true}
          listStyle='disc'
          title='Cross-Platform Solutions  We’ve Delivered'
          detail='We individually approach each cross-platform solution, find the best ways to implement it, and help the client optimize development time, budget, and efforts'
        /> */}
        {crossbuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <HireAsCrossPlatform
          detailcontent={detailscontent}
          memberdetail={memberdetails}
          isinfo={true}
          name='Why Hire Mekanism  as Cross-Platform App Development Company'
          width='100%'
        />
        {/* <BlogSection
          data={crossdata}
          title='Latest insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info='Isolating key similarities and potential obstacles that may arise during cross-platform mobile app development services.'
          fqa={fqa}
        />
      </div>
    </>
  );
}

export default CrossPlatform;
