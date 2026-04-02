import React from 'react';
import './CTO.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { cto } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { Ctodata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import CoreIndustryService from 'component/pages/Service/Component/CoreIndustry/CoreIndustry';
import {
  ServicePageIndustryConstant,
  ServicePageIndustryCustomer,
} from 'component/ReUsableComponents/CoreIndustry/CoreIndustrydata';
import BlogSection from 'component/ReUsableComponents/BlogSection/BlogSection';
import { ctodata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import QuestionSection from 'component/ReUsableComponents/QuestionSection/QuestionSection';
import { ctoFqa } from 'component/ReUsableComponents/QuestionSection/Questions/FQA';
import DiscoveryPhaseValue from '../DiscoveryPhase/DiscoveryPhaseValue/DiscoveryPhaseValue';
import {
  ctoservicedata,
  discoveryphasedatacard,
} from '../DiscoveryPhase/DiscoveryPhaseValue/DiscoveryValueCard/DiscoveryCardContant';
import Strengths from 'component/ReUsableComponents/Strengths/Strengths';
import { ctoinfos } from 'component/ReUsableComponents/Strengths/Strengthsdata';
import BookConsultaionSection from 'component/ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { ctobuildproject } from 'component/ReUsableComponents/BookConsultaionSection/buildproject';
import CTOHelpSection from 'component/pages/Expertise/CTO/CTOHelpSection/CTOHelpSection';
import {
  ctohelpdata,
  ctohelprightdata,
} from './CTOHelpSection/ctoHelpSectionData';
import CRMSolve from 'component/pages/Expertise/CRMDevService/CRMSolve/CRMSolve';
import { challengesCtoData } from 'common/Challenges';
import DevSection from 'component/pages/HomePage/DevSection/DevSection';
// import { discoveryphasedata } from '../DiscoveryPhase/DiscoveryPhaseValue/DiscoveryValueCard/DiscoveryCardContant';
import {
  CaseIndustryConstantCTO,
  CaseIndustryCustomerCTO,
} from 'component/pages/HomePage/DevSection/DevSectiondata';
// import { discoveryphasedata } from './DiscoveryPhaseValue/DiscoveryValueCard/DiscoveryCardContant';
function CTO() {
  return (
    <>
      <TitleBar
        heroSection={cto}
        extraClassName='cto-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isInfo={true}
        isButton={true}
      />
      <div className='cto-conatiner'>
        {Ctodata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <CRMSolve
          challengesCrmData={challengesCtoData}
          title='Benefits of CTO as a Service'
          islist={true}
        />

        {ctobuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <CTOHelpSection
          header='How can CTOs help your business?'
          info='When companies require high-level technical experts, they hire chief technology officers to oversee software development operations.'
          listcontent={ctohelpdata}
          title1='For Startups'
          title2='For Enterprises'
          listcontentrightside={ctohelprightdata}
        />
        <DiscoveryPhaseValue
          title='Types of CTO Services'
          info='CTOs handle various tasks and take over different responsibilities. That’s why CTOaaS providers create different types of this service.'
          discoveryphasedata={discoveryphasedatacard}
        />
        <DevSection
          DevSectionContent={CaseIndustryConstantCTO}
          islink={true}
          isInfo={true}
          className='coreindustry'
          title='Core industry expertise'
          info="CTO services vary from full-time leadership to flexible, on-demand partnerships. You can pick the model that fits your company's needs and budget."
          isContent={true}
        />
        <DevSection
          DevSectionContent={CaseIndustryCustomerCTO}
          islink={true}
          isInfo={false}
          title='We also have customers in these domains'
          className='caseindustry'
          liclass='liclass'
          isContent={true}
          extraclassname='devsection-class'
        />
        {/* <Strengths
          info={ctoinfos}
          header='Achieve your business goals with CTO services'
          isNumber='true'
        /> */}
        <DiscoveryPhaseValue
          title='Types of CTO Services'
          info='CTOs handle various tasks and take over different responsibilities. That’s why CTOaaS providers create different types of this service.'
          discoveryphasedata={ctoservicedata}
        />
        {/* <BlogSection
          data={ctodata}
          header='CTO as a Service insights'
          title='Latest insights'
          isButton={true}
        /> */}
        <QuestionSection
          title='Questions you may have'
          info="We've put together popular questions related to CTO as a Service so you can find quick answers to common issues"
          fqa={ctoFqa}
        />
      </div>
    </>
  );
}

export default CTO;
