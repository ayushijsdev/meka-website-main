import React from 'react';
import FeatureDev from '../../ReUsableComponents/FeatureDev/FeatureDev';
import { PortfolioDetails } from '../../ReUsableComponents/TitleBar/TitleBardata';
import TitleBar from '../../ReUsableComponents/TitleBar/TitleBar';
import { PortfolioCaseStudyData } from 'component/ReUsableComponents/FeatureDev/CaseStudiesData';
import './Portfolio.scss';
import Menubar from '../../ReUsableComponents/Menubar/Menubar';
import BigButtton from '../../ReUsableComponents/BigButton/BigButton';

import {
  actionData,
  menuData,
} from '../../ReUsableComponents/Menubar/MenubarData';

function Portfolio() {
  return (
    <>
      <TitleBar
        heroSection={PortfolioDetails}
        extraClassName='portfolio-header'
        isImage={false}
        isButton={true}
        isInfo={true}
      />

      <div className='portfolio-container'>
        <Menubar
          menuData={menuData}
          menuClick={(value) => null}
          actionData={actionData}
          actionClick={(value) => null}
        />

        <FeatureDev
          title='Case Studies of all Projects'
          componentInfo={PortfolioCaseStudyData}
          showList={true}
          isFrom={true}
          listStyle='none'
        />

        <div className='btn-container'>
          <BigButtton
            text='Show Dribble'
            extraClassName='btn-bg--1'
            clickHandler={null}
          />

          <BigButtton
            text='Show Behance'
            extraClassName='btn-bg--2'
            clickHandler={null}
          />
        </div>
      </div>
    </>
  );
}

export default Portfolio;
