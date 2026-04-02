import React from 'react';
import './DedicatedDevelopment.scss';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import { dedicatedTitleDetails } from 'component/ReUsableComponents/TitleBar/TitleBardata';

import GoodChoiceTo from './GoodChoiceTo/GoodChoiceTo';
import { dedicatedgoodchoice } from '../../../../common/goodChoice';
import Strengths from 'component/ReUsableComponents/Strengths/Strengths';
import { infos } from 'component/ReUsableComponents/Strengths/Strengthsdata';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import {
  dedicatedbuildproject,
  dedicatedrevertbuildproject,
} from '../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import HireAsCrossPlatform from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/HireAsCrossPlatform';
import WeOffer from 'component/ReUsableComponents/WeOfferSection/WeOffer';
import {
  detailscontentdedicated,
  memberdetails,
} from 'component/ReUsableComponents/HireAsCrossPlatformDevelopment/hiredata';
import { dedicatedweOffer } from 'component/ReUsableComponents/WeOfferSection/weOfferdata';
import MainPivotSection from './MainPivotSection/MainPivotSection';
import { mainpivotdedicateddev } from './MainPivotSection/Mainpivotdata';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { dedicatedFqa } from '../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import TechStack from './../../HomePage/TechStack/TechStack';
import HowItsWork from './HowItsWorkSection/HowItsWork';
import { prenextDedicated } from 'common/preNextinfo';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { dedicateddata } from 'component/ReUsableComponents/PageContent/PageContentdata';
function DedicatedDevelopment() {
  return (
    <div>
      <TitleBar
        heroSection={dedicatedTitleDetails}
        extraClassName='react-native-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='dedicated-container'>
        {dedicateddata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <GoodChoiceTo
          heading='A dedicated development team so that you can...'
          icon={dedicatedgoodchoice}
        />
        <Strengths
          info={infos}
          header='Advantages of a dedicated development team model'
        />
        <HowItsWork
          title='Operational frameworks'
          info='Our approach involves a tried-and-tested, multi-phased assembly process to ensure the delivery of a dedicated development team that precisely fits your criteria.'
          prenextDedicated={prenextDedicated}
        />
        {dedicatedbuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <HireAsCrossPlatform
          extraClassName='detailtext'
          fontWeight='400'
          detailcontent={detailscontentdedicated}
          isinfo={false}
          memberdetail={memberdetails}
          fontSize='18px'
          name='What sets us apart...'
          info='Our established multi-step assembly process ensures the provision of the most suitable dedicated development team aligned with your specifications.'
        />
        <WeOffer
          info={dedicatedweOffer}
          header='Our offerings'
        />
        <TechStack />
        {dedicatedrevertbuildproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
            revert='row-reverse'
          />
        ))}
        <MainPivotSection info={mainpivotdedicateddev} />
        <QuestionSection
          title='Frequently Asked Questions'
          info='Find solutions to frequently raised queries about dedicated development team services, covering their specific traits and benefits.'
          fqa={dedicatedFqa}
        />
      </div>
    </div>
  );
}

export default DedicatedDevelopment;
