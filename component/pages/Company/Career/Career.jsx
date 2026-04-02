import React from 'react';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { creertitledetail } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import OpenVaccancySection from 'component/pages/Company/AboutMekanisam/OpenVccancySection/OpenVaccancySection';
import './Career.scss';
import VisitSection from 'component/pages/Company/AboutMekanisam/VisitSection';
function Career() {
  return (
    <>
      <TitleBar
        heroSection={creertitledetail}
        extraClassName='career-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isInfo={true}
        isButton={true}
        isAboutcontent={false}
      />
      <div className='career-container'>
        <OpenVaccancySection />
        <VisitSection />
      </div>
    </>
  );
}

export default Career;
