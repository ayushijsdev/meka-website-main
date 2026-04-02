import React from 'react';
import '../../../../../ReUsableComponents/AppBuildSection/AppBuildData.scss';
import AppBuildData from '../../../../../ReUsableComponents/AppBuildSection/AppBuildData';

import AppBuildDetails from '../../../../../ReUsableComponents/AppBuildSection/AppBuildDetails';
import './MobileAppBuild.scss';

const MobileAppBuild = ({
  MobileDevDetails,
  MobileDevBuildItems,
  MobileDevBuildTab,
  isButton,
}) => {
  return (
    <div className='iOSBuildContainer'>
      <AppBuildDetails contentDetails={MobileDevDetails} />
      <AppBuildData
        contentData={MobileDevBuildItems}
        tabs={MobileDevBuildTab}
        isButton={isButton}
      />
    </div>
  );
};

export default MobileAppBuild;
