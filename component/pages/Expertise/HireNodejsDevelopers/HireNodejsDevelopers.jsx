import React from 'react';
import './HireNodejsDevelopers.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { nodejstitlebar } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import { hirenodejsServices } from 'component/ReUsableComponents/CrossPlatformServices/CrossPlatformservicesdata';
import { featurehireflutter } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import ExtendReactjs from 'component/pages/Expertise/HireReactDevelopers/ExtendReactjs/ExtendReactjs';
import FeatureDevCRM from 'component/pages/Expertise/CRMDevService/FeatureDevCRM/FeatureDevCRM';
import BookConsultaionSection from 'component/ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { hirenodejsproject } from 'component/ReUsableComponents/BookConsultaionSection/buildproject';
import HowItsWork from 'component/pages/Service/DedicatedDevelopment/HowItsWorkSection/HowItsWork';
import { hirenodeDedicated } from 'common/preNextinfo';
import QuestionSection from 'component/ReUsableComponents/QuestionSection/QuestionSection';
import { hirenodejsdev } from 'component/ReUsableComponents/QuestionSection/Questions/FQA';
import HireNodejsTechnology from './HireNodejsTechnology/HireNodejsTechnology';
import {
  detailscontenthirenode,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import CrossPlatformServices from 'component/ReUsableComponents/CrossPlatformServices/CrossPlatformServices';
import DedicatedNodejs from './DedicatedNodejs/DedicatedNodejs';

function HireNodejsDevelopers() {
  return (
    <>
      <TitleBar
        heroSection={nodejstitlebar}
        extraClassName='hirenodejs-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={true}
        image='/images/nodejstitlebar.png'
        isContent={true}
        isInfo={false}
        style={{ width: '35%' }}
        isButton={true}
        herocontentclassname='herocontent'
        imgclassName='img-size-herosec'
        herosecWrapperClassName='hero-sec-wrapper-con'
        extraheading='h1e'
      />
      <div className='hirenodejs-container'>
        <CrossPlatformServices
          title='Node.js Development Services We Provide'
          detail='You can hire Node.js developers here and get full software development, updating, rebuilding, and scaling in one place.'
          CrossplatformServices={hirenodejsServices}
        />
        <DedicatedNodejs />
        {/* <ExtendReactjs
          title='Extend Your Node.js Development Team'
          info='Our resource manager will contact you within a couple of hours to schedule a meeting to discuss your requirements'
        /> */}
        {/* <FeatureDevCRM
          contents={featurehireflutter}
          islinks={false}
          isinfo={true}
          isbutton={true}
          title='Solutions Delivered by Our Node.js Team'
          info='We individually approach each solution for the Node.js backend and bring it to life, optimizing the client’s time, budget, and efforts'
        /> */}
        {hirenodejsproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <HireNodejsTechnology
          title='Node.js Technology Solutions We Work With'
          info='Our development team uses only the best Node.js practices to implement software solutions the way you mean it'
        />
        <HowItsWork
          title='How to Hire Node JS Developer'
          info='We use a tried-and-true multi-step assembly process so that you can hire a Node JS developer or project team that will meet all of your needs.'
          prenextDedicated={hirenodeDedicated}
        />
        <HireAsCrossPlatform
          memberdetail={memberdetails}
          extraClassName='detailtext'
          fontWeight='600'
          detailcontent={detailscontenthirenode}
          isinfo={true}
          name='Why Choose Our Node JS Developers'
          info='At Mekanism, you can get the best Node.js developer and a full team of experts. The work and results will be of the highest quality, guaranteed.'
        />
        <QuestionSection
          title='Questions you may have'
          info='We put together a list of frequently asked questions about hiring node.js developers so that you can quickly find answers to common problems.'
          fqa={hirenodejsdev}
        />
      </div>
    </>
  );
}

export default HireNodejsDevelopers;
