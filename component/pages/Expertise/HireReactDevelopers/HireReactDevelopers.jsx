import React from 'react';
import './HireReactDevelopers.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { hirereact } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import CrossPlatformServices from 'component/ReUsableComponents/CrossPlatformServices/CrossPlatformServices';
import { hirereactServices } from 'component/ReUsableComponents/CrossPlatformServices/CrossPlatformservicesdata';
import DedicatedReactjs from './DedicatedReactjs/DedicatedReactjs';
import BookConsultaionSection from 'component/ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { hirereactdevproject } from 'component/ReUsableComponents/BookConsultaionSection/buildproject';
import QuestionSection from 'component/ReUsableComponents/QuestionSection/QuestionSection';
import { hirereactdev } from 'component/ReUsableComponents/QuestionSection/Questions/FQA';
import {
  detailscontenthirereact,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import HowItsWork from 'component/pages/Service/DedicatedDevelopment/HowItsWorkSection/HowItsWork';
import { hirereactDedicated } from 'common/preNextinfo';
import FeatureDevCRM from 'component/pages/Expertise/CRMDevService/FeatureDevCRM/FeatureDevCRM';
import { featurehirereactjsdedicated } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import ExtendReactjs from './ExtendReactjs/ExtendReactjs';
import ReactjsTechnology from './ReactjsTechnology/ReactjsTechnology';
function HireReactDevelopers() {
  return (
    <>
      <TitleBar
        heroSection={hirereact}
        extraClassName='hireReact-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={true}
        image='/images/reactheader.png'
        isContent={true}
        isInfo={false}
        style={{ width: '35%' }}
        isButton={true}
        herocontentclassname='herocontent'
        imgclassName='img-size-herosec'
        herosecWrapperClassName='hero-sec-wrapper-con'
        extraheading='h1e'
      />
      <div className='hirereact-container'>
        <CrossPlatformServices
          title='React JS Development Services We Provide'
          detail='We offer custom React.js solutions that can help you make new apps, update old ones, and make your whole product run better.'
          CrossplatformServices={hirereactServices}
        />
        <DedicatedReactjs />
        {/* <ExtendReactjs
          title='Extend your React JS development team'
          info='Our resource manager will contact you within a couple of hours to schedule a meeting to discuss your requirements'
        /> */}
        {/* <FeatureDevCRM
          contents={featurehirereactjsdedicated}
          islinks={false}
          isinfo={true}
          isbutton={true}
          title='Solutions Delivered by Our React.js Team'
          info='We Individually approach each solution based on React.js and develop it, optimizing the client’s time, budget, and efforts'
        /> */}
        {hirereactdevproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <HowItsWork
          title='How to Hire React JS Developer'
          info='To make sure you get the right developers for your project, we have a clear, step-by-step process.'
          prenextDedicated={hirereactDedicated}
        />
        <ReactjsTechnology
          title='React.js Technology Solutions We Work With'
          info='Our development team uses only the best React.js practices to implement mobile and web solutions the way you mean it'
        />
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          extraClassName='detailtext'
          fontWeight='600'
          detailcontent={detailscontenthirereact}
          isinfo={true}
          name='Why Choose Our React Developers'
          info='We use a tried-and-true, multi-step process to put together a reliable, dedicated development team that meets your needs'
        />
        <QuestionSection
          title='Questions you may have'
          info='We put together a list of frequently asked questions about hiring React JS developers so that you can quickly get answers to common problems.'
          fqa={hirereactdev}
        />
      </div>
    </>
  );
}

export default HireReactDevelopers;
