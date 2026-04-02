import React from 'react';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import './ERPDevService.scss';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { erpcontentdata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import { challengesERPData } from '../../../../common/Challenges';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import {
  Erpproject,
  Erpproject2,
} from '../../../ReUsableComponents/BookConsultaionSection/buildproject';

import {
  detailscontentiterp,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';

import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { ErpFqa } from '../../../ReUsableComponents/QuestionSection/Questions/FQA';
import CRMDevelopmentLifeCycle from './ERPDevelopmentLifeCycle/ERPDevelopmentLifeCycle';
import {
  content,
  crmlifecycledata,
  rightsidecontenterp,
} from 'common/lifecycleContent';
import DevSection from 'component/pages/HomePage/DevSection/DevSection';
import {
  CaseCRMConstant,
  CaseERPCustomer,
} from 'component/pages/HomePage/DevSection/DevSectiondata';
import ReliableDevopsService from 'component/pages/Service/CostSavingDev/ReliableDevopsService/ReliableDevopsService';

import { erpcontent } from '../../../../common/reliabledevops';
import { ERPDetails } from '../../../ReUsableComponents/TitleBar/TitleBardata';
import HRMSolve from './ERPSolve/ERPSolve';
function Expertise() {
  return (
    <>
      <TitleBar
        heroSection={ERPDetails}
        extraClassName='ERP-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='ERP-container'>
        {erpcontentdata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <HRMSolve
          challengesCrmData={challengesERPData}
          title='How we solve ERP challenges'
          info='Our team will work with you to come up with a custom solution that meets the needs of your business and solves the problems you face.'
        />
        {Erpproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}

        <DevSection
          DevSectionContent={CaseERPCustomer}
          islink={true}
          isInfo={false}
          className='coreindustry'
          title='Core Industry Expertise'
          info='7+ years of experience working with complex systems, sophisticated web platforms, and mobile apps that are in line with the latest trends in the field.'
          isContent={true}
        />
        <DevSection
          DevSectionContent={CaseERPCustomer}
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
          devcontant={erpcontent}
          title='Our ERP software development services'
          detail='We help you design, build, and implement an ERP system that unites your business, improves efficiency, and drives growth.'
          istext={true}
          className='erp-reliable-content'
          colorClassname='hrm-text-color'
        />
        {Erpproject2.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <CRMDevelopmentLifeCycle
          title='Our ERP development services'
          info='Our custom ERP development services are built on a tried-and-true process that allows us to deliver high-quality ERP solutions.'
          contents={crmlifecycledata}
          additionalData={rightsidecontenterp}
          setcontents={rightsidecontenterp}
          tabletcontents={content}
        />
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          extraClassName='detailtext'
          fontWeight='400'
          detailcontent={detailscontentiterp}
          isinfo={false}
          fontSize='18px'
          name='Why Hire us as a ERP software development company'
        />
        <QuestionSection
          title='Questions you may have'
          info="If you still have ERP-related questions, we're glad to explain the most common one."
          fqa={ErpFqa}
        />
      </div>
    </>
  );
}

export default Expertise;
