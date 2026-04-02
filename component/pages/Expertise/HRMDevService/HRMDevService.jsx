import React from 'react';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import { CRMDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import './HRMDevService.scss';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { hrmcontentdata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import {
  challengesCrmData,
  challengesHrmData,
} from '../../../../common/Challenges';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import {
  Hrmproject,
  Hrmproject2,
} from '../../../ReUsableComponents/BookConsultaionSection/buildproject';

import {
  detailscontentithrm,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import { featurecrm } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';

import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import {
  CrmFqa,
  HrmFqa,
} from '../../../ReUsableComponents/QuestionSection/Questions/FQA';
import CRMDevelopmentLifeCycle from './HRMDevelopmentLifeCycle/HRMDevelopmentLifeCycle';
import FeatureDevCRM from './FeatureDevHRM/FeatureDevHRM';
import {
  content,
  crmlifecycledata,
  rightsidecontenthrm,
} from 'common/lifecycleContent';
import DevSection from 'component/pages/HomePage/DevSection/DevSection';
import {
  CaseCRMConstant,
  CaseHRMCustomer,
  CaseIndustryConstant,
  CaseIndustryCustomer,
} from 'component/pages/HomePage/DevSection/DevSectiondata';
import ReliableDevopsService from 'component/pages/Service/CostSavingDev/ReliableDevopsService/ReliableDevopsService';

import { hrmcontent } from '../../../../common/reliabledevops';
import { HRMDetails } from '../../../ReUsableComponents/TitleBar/TitleBardata';
import HRMSolve from './HRMSolve/HRMSolve';
function Expertise() {
  return (
    <>
      <TitleBar
        heroSection={HRMDetails}
        extraClassName='HRM-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='HRM-container'>
        {hrmcontentdata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <HRMSolve
          challengesCrmData={challengesHrmData}
          title='How we solve HRM challenges'
          info='For every problem, our developers provide a customized solution that meets the needs of the client.'
        />
        {Hrmproject.map((data, i) => (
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
          DevSectionContent={CaseHRMCustomer}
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
          devcontant={hrmcontent}
          title='Our HRM software development services'
          detail='As a custom HRM development company, we provide a wide range of development services to fulfill all HRM-related business needs.'
          istext={true}
          className='hrm-reliable-content'
          colorClassname='hrm-text-color'
        />
        {Hrmproject2.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <CRMDevelopmentLifeCycle
          title='Our HRM development services'
          info='Our custom HRM development services are based on a time-tested process that helps us deliver polished HRM systems'
          contents={crmlifecycledata}
          additionalData={rightsidecontenthrm}
          setcontents={rightsidecontenthrm}
          tabletcontents={content}
        />
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          extraClassName='detailtext'
          fontWeight='400'
          detailcontent={detailscontentithrm}
          isinfo={false}
          fontSize='18px'
          name='Why Hire us as an HRM software development company'
        />
        <QuestionSection
          title='Questions you may have'
          info="If you still have HRM-related questions, we're glad to explain the most common questions."
          fqa={HrmFqa}
        />
      </div>
    </>
  );
}

export default Expertise;
