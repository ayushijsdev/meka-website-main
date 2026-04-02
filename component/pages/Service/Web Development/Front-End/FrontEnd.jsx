import React from 'react';
import './FrontEnd.scss';

import QuestionSection from '../../../../ReUsableComponents/QuestionSection/QuestionSection';
import { frontFqa } from '../../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import { FrontEndDevTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import CrossPlatformServices from '../../../../ReUsableComponents/CrossPlatformServices/CrossPlatformServices';
import { frontendServices } from '../../../../ReUsableComponents/CrossPlatformServices/CrossPlatformservicesdata';
import TitleBar from '../../../../ReUsableComponents/TitleBar/TitleBar';
import { frontendproject } from '../../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import BookConsultaionSection from '../../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';

import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { frontenddata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import WeOffer from 'component/ReUsableComponents/WeOfferSection/WeOffer';
import { frontendweOffer } from 'component/ReUsableComponents/WeOfferSection/weOfferdata';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import { FrontEndCaseStudyData } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import {
  detailscontentfrontend,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
const FrontEnd = () => {
  return (
    <>
      <TitleBar
        heroSection={FrontEndDevTitleDetails}
        extraClassName='frontend-header'
        isFromArrow={true}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='frontend-container'>
        {frontenddata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <CrossPlatformServices
          title='Dive into Our Frontend Development Offerings'
          detail='Amplify the uniqueness, modernity, and alignment of your software with our personalized frontend development services, meticulously curated to maximize its impact and synchronize with your business goals.'
          CrossplatformServices={frontendServices}
        />
        {/* <FeatureDev
          componentInfo={FrontEndCaseStudyData}
          isFrom={false}
          showList={true}
          isLearn={true}
          title='Solutions Delivered by Our Frontend Team'
          detail='We individually approach each frontend development solution and bring it to life, optimizing the client’s time, budget, and efforts'
        /> */}

        {frontendproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <WeOffer
          info={frontendweOffer}
          header='Crucial Frameworks for Frontend Web Development'
          isIcon='false'
          detail='Focused on top-tier development practices and frameworks, our capable frontend unit delivers exceptional user experiences, skillfully uniting advanced features with aesthetically pleasing user interface elements.'
        />

        <HireAsCrossPlatform
          memberdetail={memberdetails}
          detailcontent={detailscontentfrontend}
          isinfo={true}
          name='Why Consider Our Frontend Services'
          info='Our frontend department consists of adept developers dedicated to continual learning, ensuring your software meets the highest standards.'
        />
        <QuestionSection
          title='Frequently Asked Questions'
          info='Learn More About Frequently Asked Questions on Frontend Development Services, Highlighting Their Features and Benefits.'
          fqa={frontFqa}
        />
      </div>
    </>
  );
};

export default FrontEnd;
