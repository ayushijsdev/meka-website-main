/* eslint-disable react/jsx-key */
import React from 'react';
import CustomerSoftwareSolution from './CustomerSolution/CustomerSoftwareSolution';
import TechChallenge from 'component/ReUsableComponents/TechChallenges/TechChallenge';
import BusinessHelp from './BusinessHelp/BusinessHelp';
import DeploymentFlow from './DeploymentFlow/DeploymentFlow';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { serviceFqa } from '../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import { servicebuildproject } from 'component/ReUsableComponents/BookConsultaionSection/buildproject';
import { ServiceTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import TitleBar from './../../../ReUsableComponents/TitleBar/TitleBar';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { servicesdatas } from '../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import ServicesHeroSection from '../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import './ServiceTitleBar.scss';
import {
  CaseIndustryConstant,
  CaseIndustryCustomer,
} from 'component/pages/HomePage/DevSection/DevSectiondata';
import { ServicePageTechChallenge } from 'component/ReUsableComponents/TechChallenges/techchallengedata';
import FeaturedPartners from 'component/pages/HomePage/FeaturedPartners/FeaturedPartners';
import DevSection from 'component/pages/HomePage/DevSection/DevSection';

function Service() {
  return (
    <>
      <TitleBar
        heroSection={ServiceTitleDetails}
        extraClassName='service-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='service-container'>
        {servicesdatas.map((data, i) => (
          <ServicesHeroSection
            {...data}
            key={i}
          />
        ))}

        <FeaturedPartners />
        <CustomerSoftwareSolution />
        <TechChallenge ServicePageTechChallenge={ServicePageTechChallenge} />
        <DeploymentFlow
          title='A Glimpse Into Our Software Development Workflow'
          info='Our commitment to excellence is reflected in our use of a comprehensive software development life cycle (SDLC) to produce a efficient product that meets your preferences and aligns with market needs.'
        />

        <DevSection
          DevSectionContent={CaseIndustryConstant}
          islink={true}
          isInfo={false}
          className='coreindustry'
          title='Core competency in the industry'
          info='A decade long hands-on experience in developing cutting-edge software, web sites, and Android/IoS apps in tune with the industry trends.'
          isContent={true}
        />
        <DevSection
          DevSectionContent={CaseIndustryCustomer}
          islink={true}
          isInfo={false}
          title='We also serve clients across these industries'
          className='caseindustry'
          liclass='liclass'
          isContent={true}
        />
        {servicebuildproject.map((data, i) => (
          <BookConsultaionSection
            {...data}
            key={i}
          />
        ))}
        <BusinessHelp />
        <QuestionSection
          fqa={serviceFqa}
          title='Frequently Asked Questions'
          info='Explore our software development services and expertise.'
        />
      </div>
    </>
  );
}

export default Service;
