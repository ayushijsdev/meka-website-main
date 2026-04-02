import React from 'react';

import TechStack from './TechStack/TechStack';
import AboutUs from './AboutUs/AboutUs';
import DevSection from './DevSection/DevSection';

import { HomeTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import './Home.scss';
import TitleBar from '../../ReUsableComponents/TitleBar/TitleBar';
import BlogSection from '../../ReUsableComponents/BlogSection/BlogSection';
import { homedata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import { CaseStudyContent } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import FeaturedPartners from './FeaturedPartners/FeaturedPartners';
import {
  CaseIndustryConstant,
  CaseIndustryCustomer,
  DevSectionContent,
} from './DevSection/DevSectiondata';
const Home = () => {
  return (
    <div className='HomePage'>
      <TitleBar
        heroSection={HomeTitleDetails}
        extraClassName='home-header'
        isFromArrow={false}
        isToArrow={false}
        isImage={true}
        isInfo={true}
        isButton={true}
        herocontentclassname='herocontent'
        extraheading='h1e'
      />
      <div className='home-container'>
        <DevSection
          DevSectionContent={DevSectionContent}
          islink={false}
          isInfo={true}
          arrowclass='arrowsec'
          isContent={false}
        />

        {/* <FeatureDev
          componentInfo={CaseStudyContent}
          isFrom={true}
          showList={false}
          isLearn={true}
          listStyle='none'
          title='Case Studies'
          extraclass='featuredev'
        /> */}
        {/* <CaseIndustry /> */}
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
          extraclassname='devsection-class'
        />
        <TechStack />

        <FeaturedPartners />
        {/* <BlogSection
          data={homedata}
          header='Latest insights'
          isButton={true}
        /> */}
        <AboutUs />
      </div>
    </div>
  );
};

export default Home;
