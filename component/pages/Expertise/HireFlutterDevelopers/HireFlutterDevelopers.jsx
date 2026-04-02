import React from 'react';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { hireflutter } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import './HireFlutterDevelopers.scss';
import Dedicatedflutter from './Dedicatedflutter/Dedicatedflutter';
import { hireflutterServices } from 'component/ReUsableComponents/CrossPlatformServices/CrossPlatformservicesdata';
import CrossPlatformServices from 'component/ReUsableComponents/CrossPlatformServices/CrossPlatformServices';
import ExtendReactjs from '../HireReactDevelopers/ExtendReactjs/ExtendReactjs';
import FeatureDevCRM from 'component/pages/Expertise/CRMDevService/FeatureDevCRM/FeatureDevCRM';
import { featurehireflutter } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import BookConsultaionSection from 'component/ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { hireflutterproject } from 'component/ReUsableComponents/BookConsultaionSection/buildproject';
import HowItsWork from 'component/pages/Service/DedicatedDevelopment/HowItsWorkSection/HowItsWork';
import { hirereactDedicated } from 'common/preNextinfo';
import { hireflutterdev } from 'component/ReUsableComponents/QuestionSection/Questions/FQA';
import Hirefluttertechnology from './HirefluttertechnologyLogo/Hirefluttertechnology';
import QuestionSection from 'component/ReUsableComponents/QuestionSection/QuestionSection';
import {
  detailscontenthireflutter,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
function HireFlutterDevelopers() {
  return (
    <>
      <TitleBar
        heroSection={hireflutter}
        extraClassName='hireflutter-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={true}
        image='/images/flutterdev.png'
        isContent={true}
        isInfo={false}
        isButton={true}
        herocontentclassname='herocontent'
        imgclassName='img-size-herosec'
        herosecWrapperClassName='hero-sec-wrapper-con'
        extraheading='h1e'
      />
      <div className='hireflutter-container'>
        <CrossPlatformServices
          title='Flutter App Development Services We Provide'
          detail='Our Flutter experts can build fast, secure, scalable apps. Whether you need full-cycle development, migration, or ongoing support, we can set up a flexible engagement model that fits your business goals.'
          CrossplatformServices={hireflutterServices}
          style={{ marginTop: '80px' }}
        />
        <Dedicatedflutter />
        {/* <ExtendReactjs
          title='Extend Your Flutter Development Team'
          info='Our resource manager will contact you within a couple of hours to schedule a meeting to discuss your requirements'
        /> */}
        {/* <FeatureDevCRM
          contents={featurehireflutter}
          islinks={false}
          isinfo={true}
          isbutton={true}
          title='Solutions Delivered by Our Flutter Team'
          info='We individually approach each Flutter-based solution and bring it to life, optimizing the client’s time, budget, and efforts'
        /> */}
        <Hirefluttertechnology
          title='Flutter Soft Technology We Work With'
          info='Our development team uses only the best Flutter practices to implement mobile and web solutions the way you mean it'
        />
        {hireflutterproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <HowItsWork
          title='How to Hire Flutter Developer'
          info="We've made it easy to find the best Flutter developers for your project with a clear, step-by-step process that guarantees the quality of the team and the work they do."
          prenextDedicated={hirereactDedicated}
        />
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          extraClassName='detailtext'
          fontWeight='600'
          detailcontent={detailscontenthireflutter}
          isinfo={true}
          name='Why Choose Our Flutter Developers'
          info='We offer top Flutter developers with the ideal combination of expertise, reliability, and flexibility to help your business succeed.'
        />
        <QuestionSection
          title='Questions you may have'
          info='We`ve put together popular questions related to hiring Flutter developers so you can find quick answers to common issues'
          fqa={hireflutterdev}
        />
      </div>
    </>
  );
}

export default HireFlutterDevelopers;
