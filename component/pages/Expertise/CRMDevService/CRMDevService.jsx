import React from 'react';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import { CRMDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import './CRMDevService.scss';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { crmcontentdata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import CRMSolve from './CRMSolve/CRMSolve';
import { challengesCrmData } from '../../../../common/Challenges';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import {
  Crmproject,
  Crmproject2,
} from '../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';

import {
  detailscontentit,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import { featurecrm } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';

import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { CrmFqa } from '../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import CRMDevelopmentLifeCycle from './CRMDevelopmentLifeCycle/CRMDevelopmentLifeCycle';
import FeatureDevCRM from './FeatureDevCRM/FeatureDevCRM';
import {
  content,
  crmlifecycledata,
  rightsidecontent,
} from 'common/lifecycleContent';
import DevSection from 'component/pages/HomePage/DevSection/DevSection';
import {
  CaseCRMConstant,
  CaseCRMCustomer,
  CaseIndustryConstant,
  CaseIndustryCustomer,
} from 'component/pages/HomePage/DevSection/DevSectiondata';
import ReliableDevopsService from 'component/pages/Service/CostSavingDev/ReliableDevopsService/ReliableDevopsService';

import { crmcontent } from '../../../../common/reliabledevops';
function Expertise() {
  return (
    <>
      <TitleBar
        heroSection={CRMDetails}
        extraClassName='CRM-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='CRM-container'>
        {crmcontentdata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <CRMSolve
          challengesCrmData={challengesCrmData}
          title='How we solve CRM challenges'
          info="We create a personalized CRM solution according to your company's specific requirements and expansion goals."
        />
        {Crmproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}

        <DevSection
          DevSectionContent={CaseCRMConstant}
          islink={true}
          isInfo={false}
          className='coreindustry'
          title='Core Industry Expertise'
          info="Building specialized web platforms for more than ten years has taught us exactly what works, what doesn't, and how to build solutions that deliver results from day one."
          isContent={true}
        />
        <DevSection
          DevSectionContent={CaseCRMCustomer}
          islink={true}
          isInfo={false}
          title='We Also Serve Clients Across These Industries'
          className='caseindustry'
          liclass='liclass'
          isContent={true}
          extraclassname='devsection-class'
        />

        {/* <FeatureDevCRM
          contents={featurecrm}
          islinks={true}
          isinfo={false}
          isbutton={false}
          title='CRM solutions we’ve delivered'
          info='We individually approach each solution for the Node.js backend and bring it to life, optimizing the client’s time, budget, and efforts'
        /> */}

        <ReliableDevopsService
          devcontant={crmcontent}
          title='Our CRM software development services'
          detail="From startups to enterprise clients, we've delivered systems that help teams work smarter, faster, and more efficiently."
          istext={true}
          className='crm-reliable-content'
          colorClassname='crm-text-color'
        />
        {Crmproject2.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <CRMDevelopmentLifeCycle
          title='Our CRM development cycle'
          info='A clear, proven process from discovery to support, delivering a CRM that works from day one.'
          contents={crmlifecycledata}
          additionalData={rightsidecontent}
          setcontents={rightsidecontent}
          tabletcontents={content}
        />
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          extraClassName='detailtext'
          fontWeight='400'
          detailcontent={detailscontentit}
          isinfo={false}
          fontSize='18px'
          name='Why Businesses Choose Us as a CRM Software Development Company'
        />
        <QuestionSection
          title='Questions you may have'
          info='Here are the answers to the most common questions businesses ask while considering a custom CRM.'
          fqa={CrmFqa}
        />
      </div>
    </>
  );
}

export default Expertise;
