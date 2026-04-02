import React from 'react';
import AppBuildData from '../../../../../ReUsableComponents/AppBuildSection/AppBuildData';
import './AndroidAppBuild.scss';

import AppBuildDetails from '../../../../../ReUsableComponents/AppBuildSection/AppBuildDetails';

const AndroidAppBuild = ({
  AndroidDetails,
  AndroidAppBuildItems,
  AndroidTabs,
  isButton,
}) => {
  return (
    <>
      <div className='androidAppBuildContainer'>
        <AppBuildDetails contentDetails={AndroidDetails} />
        <AppBuildData
          contentData={AndroidAppBuildItems}
          tabs={AndroidTabs}
          isButton={isButton}
        />
      </div>
    </>
  );
};
export default AndroidAppBuild;
