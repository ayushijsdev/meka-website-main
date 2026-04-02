import React, { useState } from 'react';
import './ERPDevelopmentLifeCycle.scss';
import LifeCycleContent from './LifeCycleContent/LifeCycleContent';
import {
  content,
  crmlifecycledata,
  rightsidecontent,
} from '../../../../../common/lifecycleContent';
import RightSideContent from './LifeCycleContentRightSide/RightSideContent';
import LifeCycleContentTabletview from './LifeCycleContentTabletview';

function HRMDevelopmentLifeCycle({
  title,
  info,
  contents,
  additionalData,
  setcontents,
  tabletcontents,
}) {
  const [selectedStack, setSelectedStack] = useState(0);

  return (
    <div className='erp-lifecycle-wrapper'>
      <div className='erp-lifecycle-text-wrapper'>
        <h2 className='sub_header_font fw-6'>{title}</h2>
        <p className='content_para'>{info}</p>
      </div>
      <div className='lifecycle-content-wrapper'>
        <LifeCycleContent
          contents={contents}
          setSelectedStack={setSelectedStack}
          selectedStack={selectedStack}
          additionalData={additionalData}
        />
        <RightSideContent
          setcontents={setcontents}
          selectedStack={selectedStack}
        />
        <LifeCycleContentTabletview tabletcontents={tabletcontents} />
      </div>
    </div>
  );
}

export default HRMDevelopmentLifeCycle;
