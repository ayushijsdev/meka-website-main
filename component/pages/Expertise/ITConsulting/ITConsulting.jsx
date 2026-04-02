import React from 'react';
import './ITConsulting.scss';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import { ITDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { itcontentdata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import Strengths from 'component/ReUsableComponents/Strengths/Strengths';
import { itinfos } from 'component/ReUsableComponents/Strengths/Strengthsdata';
import TechChallenge from 'component/ReUsableComponents/TechChallenges/TechChallenge';
import { itTechChallenge } from 'component/ReUsableComponents/TechChallenges/techchallengedata';

import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { itproject } from '../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { itFqa } from '../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import WeOffer from 'component/ReUsableComponents/WeOfferSection/WeOffer';
import { itweOffer } from 'component/ReUsableComponents/WeOfferSection/weOfferdata';
import { AdvanceitAppContent } from '../../../../component/ReUsableComponents/AdvanceTechnology/AdvanceTech';
import AdvancedAppContent from './AdvancedAppContent/AdvancedAppContent';
import {
  detailscontentit,
  itdetailscontentit,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import DevSection from 'component/pages/HomePage/DevSection/DevSection';
import {
  CaseIndustryConstant,
  CaseIndustryCustomer,
  ItIndustryCustomer,
  ItServicesConstant,
} from 'component/pages/HomePage/DevSection/DevSectiondata';
function ITConsulting() {
  return (
    <div>
      <TitleBar
        heroSection={ITDetails}
        extraClassName='IT-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='it-consulting-container'>
        {itcontentdata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <Strengths
          info={itinfos}
          header='IT consulting services benefits'
        />
        <TechChallenge ServicePageTechChallenge={itTechChallenge} />

        <AdvancedAppContent appcontent={AdvanceitAppContent} />
        <DevSection
          DevSectionContent={ItServicesConstant}
          islink={true}
          isInfo={false}
          className='coreindustry'
          title='Core industry expertise'
          info='Over a 7+ years of developing specialized web platforms has taught us exactly what works, and how to create solutions that start producing results right away.'
          isContent={true}
        />
        <DevSection
          DevSectionContent={ItIndustryCustomer}
          islink={true}
          isInfo={false}
          title='We also have customers in these domains'
          className='caseindustry'
          liclass='liclass'
          isContent={true}
          extraclassname='devsection-class'
        />
        <WeOffer
          info={itweOffer}
          header='Custom software development services'
          detail='For every problem, our developers provide a customized solution that meets the needs of the client.'
        />
        {itproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          extraClassName='detailtext'
          fontWeight='400'
          fontSize='18px'
          detailcontent={itdetailscontentit}
          isinfo={false}
          name='Why Hire Mekanism as IT consulting services company'
        />
        <QuestionSection
          title='Questions you may have'
          info="We've put together popular questions related to IT consulting services so you can find quick answers to common issues"
          fqa={itFqa}
        />
      </div>
    </div>
  );
}

export default ITConsulting;
