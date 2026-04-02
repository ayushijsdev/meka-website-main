import React from 'react';
import './InternshipUiUx.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { internuiuxtitledetail } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import InternshipReactContent from './InternshipUiUxContent/InternshipUiUxContent';
import JoinOurCompany from 'component/pages/Company/AboutMekanisam/OpenVccancySection/JoinOurCompany/JoinOurCompany';
function InternshipUiUx() {
  return (
    <>
      <TitleBar
        heroSection={internuiuxtitledetail}
        extraClassName='internuiux-header'
        isFromArrow={true}
        isToArrow={true}
        isImage={false}
        isInfo={false}
        isButton={true}
        isAboutcontent={false}
        ifloaction={true}
      />

      <InternshipReactContent />
      <JoinOurCompany
        classname='joinourcom-container'
        extraclassname='joinourcom-container-mobile'
      />
    </>
  );
}

export default InternshipUiUx;
