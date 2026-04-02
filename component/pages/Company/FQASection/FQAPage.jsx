import React from 'react';
import './FQAPage.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { fqasectitledetail } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import FQApageContent from './FQApageContentSec/FQApageContent';
function FQASection() {
  return (
    <>
      <TitleBar
        heroSection={fqasectitledetail}
        extraClassName='fqapage-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={true}
        image='/images/fqa.png'
        isContent={false}
        isInfo={true}
        style={{ width: '35%' }}
        isButton={false}
        herosecWrapperClassName='fqa-herosecWrapper'
        herocontentclassname='fqa-herocontent'
      />
      <FQApageContent />
    </>
  );
}

export default FQASection;
