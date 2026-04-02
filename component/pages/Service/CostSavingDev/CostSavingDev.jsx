import React from 'react';
import './CostSavingDev.scss';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import { costsavingTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import ServicesHeroSection from '../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import { costdatas } from 'component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import ReliableDevopsService from './ReliableDevopsService/ReliableDevopsService';
import { reliabledevopsdata } from '../../../../common/reliabledevops';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { costsavingbuildproject } from 'component/ReUsableComponents/BookConsultaionSection/buildproject';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import { CaseStudyContent } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import BlogSection from '../../../ReUsableComponents/BlogSection/BlogSection';
import { costdata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { costsavingFqa } from 'component/ReUsableComponents/QuestionSection/Questions/FQA';
import DevOpsValues from './DevOpsValues/DevOpsValues';
import { devopsvalues } from './DevOpsValues/devOpsdata';
import DevOpsTechStack from './DevOpsTechStack/DevOpsTechStack';
import {
  cloudstacklogo,
  stacklogosourcecode,
  stacklogocicd,
  stacklogowebserver,
  stacklogocontainer,
  stacklogoapplication,
  stacklogomonitoring,
  stacklogocode,
} from '../../../../common/devOpsTechStack/TechstackLogo';
function CostSavingDev() {
  return (
    <div>
      <TitleBar
        heroSection={costsavingTitleDetails}
        extraClassName='cost-saving-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='costsaving-container'>
        {costdatas.map((crossservicedata, i) => (
          <ServicesHeroSection
            key={i}
            {...crossservicedata}
          />
        ))}
        <ReliableDevopsService
          devcontant={reliabledevopsdata}
          islink={true}
          title='Reliable DevOps Support'
          detail='Accelerate time to market while prioritizing reliability, security, and compliance with our aid. Optimize processes and expedite innovation with our assistance.'
        />
        <DevOpsValues values={devopsvalues} />
        {costsavingbuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        {/* <FeatureDev
          componentInfo={CaseStudyContent}
          isFrom={true}
          showList={false}
          listStyle='none'
          title='Best Projects Within Our DevOps Services'
        /> */}
        <DevOpsTechStack
          title='DevOps software stack'
          detail='We use battle-tested and flexible technologies to design solutions that are both cost-effective and efficient, customized to meet your business demands.'
          cloudstacklogo={cloudstacklogo}
          stacklogosourcecode={stacklogosourcecode}
          stacklogocicd={stacklogocicd}
          stacklogowebserver={stacklogowebserver}
          stacklogocontainer={stacklogocontainer}
          stacklogoapplication={stacklogoapplication}
          stacklogomonitoring={stacklogomonitoring}
          stacklogocode={stacklogocode}
        />
        {/* <BlogSection
          data={costdata}
          header='DevOps insights'
          title='DevOps insights'
          isButton={false}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info="We've put together popular questions related to DevOps Services so you can find quick answers to common issues."
          fqa={costsavingFqa}
        />
      </div>
    </div>
  );
}

export default CostSavingDev;
