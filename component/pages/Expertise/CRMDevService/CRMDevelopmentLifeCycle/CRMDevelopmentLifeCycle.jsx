import React, { useState } from 'react';
import './CRMDevelopmentLifeCycle.scss';
import LifeCycleContent from './LifeCycleContent/LifeCycleContent';
import {
  content,
  crmlifecycledata,
  rightsidecontent,
} from '../../../../../common/lifecycleContent';
import RightSideContent from './LifeCycleContentRightSide/RightSideContent';
import LifeCycleContentTabletview from './LifeCycleContentTabletview';

function CRMDevelopmentLifeCycle({
  title,
  info,
  contents,
  additionalData,
  setcontents,
  tabletcontents,
}) {
  const [selectedStack, setSelectedStack] = useState(0);

  return (
    <div className='crm-lifecycle-wrapper'>
      <div className='crm-lifecycle-text-wrapper'>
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

export default CRMDevelopmentLifeCycle;
