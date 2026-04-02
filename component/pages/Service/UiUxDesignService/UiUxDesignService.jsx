import React from 'react';
import './UiUxDesignService.scss';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import { uiuxTitleDetails } from '../../../../component/ReUsableComponents/TitleBar/TitleBardata';
import ServicesHeroSection from '../../../ReUsableComponents/ServiceHeroSection/ServicesHeroSection';
import { uiuxdatas } from '../../../../component/ReUsableComponents/ServiceHeroSection/ServicesHeroSectiondata/ServicesHeroSectiondata';
import DesignForMobileWeb from './DesignForMobileWeb/DesignForMobileWeb';
import { designcard } from 'component/pages/Service/UiUxDesignService/DesignForMobileWeb/DegineMobileCarddata';
import Recognition from './Recognition/Recognition';
import { recognitionlogo } from './Recognition/Recognitonlogodata';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { uiuxbuildproject } from '../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import BlogSection from '../../../ReUsableComponents/BlogSection/BlogSection';
import { uiuxdata } from 'component/ReUsableComponents/BlogSection/blogsdata';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { uiuxFqa } from '../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import FeatureDev from 'component/ReUsableComponents/FeatureDev/FeatureDev';
import { CaseStudyContent } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import TimeTested from './TimeTestedSection/TimeTested';
import { uiuxtimetested } from './TimeTestedSection/TimeTesteddata';
import UiUxDesignProcess from './UiUxDesignProcess/UiUxDesignProcess';
import DesignTools from './DesignTools/DesignTools';

function UiUxDesignService() {
  return (
    <div>
      <TitleBar
        heroSection={uiuxTitleDetails}
        extraClassName='uiux-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='uiux-container'>
        {uiuxdatas.map((data, i) => (
          <ServicesHeroSection
            key={i}
            {...data}
          />
        ))}
        <DesignForMobileWeb designcard={designcard} />
        {/* <Recognition recognitionlogo={recognitionlogo} /> */}
        <TimeTested uiuxtimetested={uiuxtimetested} />
        {/* <FeatureDev
          componentInfo={CaseStudyContent}
          isFrom={true}
          showList={false}
          listStyle='none'
          title='Best Projects Within Our UI/UX Design Services'
        /> */}
        <UiUxDesignProcess />
        {uiuxbuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <DesignTools />
        {/* <BlogSection
          data={uiuxdata}
          header='UI/UX design insights'
          title='UI/UX design insights'
          isButton={false}
        /> */}
        <QuestionSection
          title='Frequently Asked Questions'
          info="We've gathered key questions about the UI/UX workflow and provided quick answers to common concerns."
          fqa={uiuxFqa}
        />
      </div>
    </div>
  );
}

export default UiUxDesignService;
