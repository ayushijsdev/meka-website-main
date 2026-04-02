import React from 'react';

import { BackEndDevTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import './BackEnd.scss';
import TitleBar from '../../../../ReUsableComponents/TitleBar/TitleBar';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import { FrontEndCaseStudyData } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import CrossPlatformServices from '../../../../ReUsableComponents/CrossPlatformServices/CrossPlatformServices';
import { backendServices } from '../../../../ReUsableComponents/CrossPlatformServices/CrossPlatformservicesdata';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { backenddata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import BookConsultaionSection from '../../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { backendproject } from '../../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { backFqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import WeOffer from 'component/ReUsableComponents/WeOfferSection/WeOffer';
import { backendweOffer } from 'component/ReUsableComponents/WeOfferSection/weOfferdata';
import {
  detailscontentbackend,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import { backendDetailsData } from './backenddata';
import TechStackGrid from '../../../../ReUsableComponents/TechStackGrid/TechStackGrid';

const BackEnd = () => {
  return (
    <>
      <TitleBar
        heroSection={BackEndDevTitleDetails}
        extraClassName='backend-header'
        isFromArrow={true}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='backend-container'>
        {backenddata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <CrossPlatformServices
          title='Explore our backend development solutions'
          detail="Benefit from our bespoke backend development services, designed to enhance your software's performance, security, and resilience in line with your business objectives."
          CrossplatformServices={backendServices}
        />

        {/* <FeatureDev
          componentInfo={FrontEndCaseStudyData}
          isFrom={false}
          showList={true}
          isLearn={true}
          listStyle='disc'
          title='Solutions Delivered by Our Backend Team'
          detail='We individually approach each backend development solution and bring it to life, optimizing the client’s time, budget, and efforts'
        /> */}
        {backendproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}

        <WeOffer
          info={backendweOffer}
          header='Key Technology Stack for Backend Development'
          isIcon='false'
          detail='Using cutting-edge development practices and integrations, our backend team shapes project requirements into a dependable software architecture.'
        />
        <TechStackGrid data={backendDetailsData} />
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          detailcontent={detailscontentbackend}
          isinfo={true}
          name='Why consider our backend Services'
          info='With a team of seasoned developers, we ensure continuous learning of new technologies to maintain the highest software quality standards.'
        />

        <QuestionSection
          title='Frequently Asked Questions'
          info='Find out more about Commonly Asked Questions Regarding Backend Development Services, their characteristics and benefits.'
          fqa={backFqa}
        />
      </div>
    </>
  );
};

export default BackEnd;
