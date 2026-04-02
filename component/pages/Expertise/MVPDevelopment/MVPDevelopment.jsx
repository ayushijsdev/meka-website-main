import { mvp } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import React from 'react';
import './MVPDevelopment.scss';

import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import NeedDiscoveryPhase from '../DiscoveryPhase/NeedDiscoveryPhase/NeedDiscoveryPhase';
import { Mvpdata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import { mvpdata } from '../DiscoveryPhase/NeedDiscoveryPhase/NeedDiscoveryData';

import DevSection from 'component/pages/HomePage/DevSection/DevSection';
import CRMDevelopmentLifeCycle from '../CRMDevService/CRMDevelopmentLifeCycle/CRMDevelopmentLifeCycle';
import {
  mvpcontent,
  mvplifecycledata,
  mvprightsidecontent,
} from 'common/lifecycleContent';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import { mvpCaseStudyContent } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import QuestionSection from 'component/ReUsableComponents/QuestionSection/QuestionSection';
import { mvpFqa } from 'component/ReUsableComponents/QuestionSection/Questions/FQA';
import AdvancedIoSAppContent from 'component/pages/Service/Mobile Development/IosDevelopment/AdvancedIoSAppContent/AdvancedIoSAppContent';
import { AdvancemvpAppContent } from 'component/ReUsableComponents/AdvanceTechnology/AdvanceTech';
import TechChallenge from 'component/ReUsableComponents/TechChallenges/TechChallenge';
import { ctoTechChallenge } from 'component/ReUsableComponents/TechChallenges/techchallengedata';
import {
  CaseIndustryConstantMVP,
  CaseIndustryCustomerMVP,
} from 'component/pages/HomePage/DevSection/DevSectiondata';
function MVPDevelopment() {
  return (
    <>
      <TitleBar
        heroSection={mvp}
        extraClassName='mvp-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />

      <div className='mvp-container'>
        {Mvpdata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        {mvpdata.map((data, i) => (
          <NeedDiscoveryPhase
            {...data}
            key={i}
            isCheck={false}
          />
        ))}
        <AdvancedIoSAppContent
          componentInfo={AdvancemvpAppContent}
          title='What steps to take before MVP development'
          detail="A successful MVP starts with a solid base. We outline what you're building and why to help you start and ensure your product solves a user problem."
          listStyle='none'
          islist={false}
          istext={true}
          isIndex={true}
          buttonName='sss'
        />

        <DevSection
          DevSectionContent={CaseIndustryConstantMVP}
          islink={true}
          isInfo={false}
          className='coreindustry'
          title='Core industry expertise'
          info="We've been creating complex systems, mobile applications, and advanced web platforms, aligning with industry trends for over 7+ years."
          isContent={true}
        />
        <DevSection
          DevSectionContent={CaseIndustryCustomerMVP}
          islink={true}
          isInfo={false}
          title='We also have customers in these domains'
          className='caseindustry'
          liclass='liclass'
          isContent={true}
          extraclassname='devsection-class'
        />
        <TechChallenge ServicePageTechChallenge={ctoTechChallenge} />
        <CRMDevelopmentLifeCycle
          title='MVP development process'
          info='We follow a flexible, collaborative process designed to bring your product vision to life quickly and efficiently, making sure it meets market demands from day one.'
          contents={mvplifecycledata}
          additionalData={mvprightsidecontent}
          setcontents={mvprightsidecontent}
          tabletcontents={mvpcontent}
        />
        {/* <FeatureDev
          componentInfo={mvpCaseStudyContent}
          isFrom={true}
          showList={true}
          isLearn={false}
          listStyle='none'
          title='MVP delivery overview'
          detail='See the results of MVP development we’ve done for one of our clients to build a mobile app for Android and iOS.'
        /> */}
        <QuestionSection
          title='Questions you may have'
          info='MVP stands for a minimum viable product. It’s a product with just enough features to be usable by first customers.'
          fqa={mvpFqa}
        />
      </div>
    </>
  );
}

export default MVPDevelopment;
