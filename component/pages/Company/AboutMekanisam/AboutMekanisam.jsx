import React from 'react';
import './AboutMekanisam.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { aboutmeka } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import ValuesSection from './ValuesSection/ValuesSection';
import HealthLife from './HealthLife/HealthLife';
import VisitSection from './VisitSection/VisitSection';
function AboutMekanisam() {
  return (
    <>
      <TitleBar
        heroSection={aboutmeka}
        extraClassName='about-header'
        isFromArrow={false}
        isToArrow={false}
        isImage={false}
        isInfo={true}
        isButton={false}
        isAboutcontent={true}
        heroclassname='herocontentextra'
        herocontentclassnameDetail='herocontent-aboutmeka'
      />
      <div className='about-container'>
        <ValuesSection />
        <HealthLife />
        <VisitSection />
      </div>
    </>
  );
}

export default AboutMekanisam;
