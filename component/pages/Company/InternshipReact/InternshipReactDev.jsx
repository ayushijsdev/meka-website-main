import React from 'react';
import './InternshipReactDev.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { internreacttitledetail } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import InternshipReactContent from './InternshipReactContent/InternshipReactContent';
import JoinOurCompany from 'component/pages/Company/AboutMekanisam/OpenVccancySection/JoinOurCompany/JoinOurCompany';
function InternshipReactDev() {
  return (
    <>
      <TitleBar
        heroSection={internreacttitledetail}
        extraClassName='internreact-header'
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

export default InternshipReactDev;
