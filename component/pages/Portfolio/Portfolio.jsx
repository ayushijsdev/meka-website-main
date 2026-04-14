import React, { useMemo, useState } from 'react';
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
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeAction, setActiveAction] = useState('All');
  const [selectedMenuValues, setSelectedMenuValues] = useState({
    Industry: 'All',
    Technology: 'All',
    Country: 'All',
  });
 
  const menuOptions = useMemo(() => {
    const collectUnique = (items) => ['All', ...new Set(items.filter(Boolean))];
 
    return {
      Industry: collectUnique(
        PortfolioCaseStudyData.map(
          (item) => item.industry || item.breadCrumbsTwo
        )
      ),
      Technology: collectUnique(
        PortfolioCaseStudyData.flatMap((item) =>
          (item.techName || '')
            .split(',')
            .map((tech) => tech.replace(/\s+/g, ' ').trim())
            .filter(Boolean)
        )
      ),
      Country: collectUnique(
        PortfolioCaseStudyData.map((item) => item.countryName)
      ),
    };
  }, []);
 
  const filteredCaseStudies = useMemo(() => {
    return PortfolioCaseStudyData.filter((item) => {
      const itemTechList = (item.techName || '')
        .split(',')
        .map((tech) => tech.replace(/\s+/g, ' ').trim())
        .filter(Boolean);
 
      const industryMatches =
        selectedMenuValues.Industry === 'All' ||
        (item.industry || item.breadCrumbsTwo) === selectedMenuValues.Industry;
 
      const technologyMatches =
        selectedMenuValues.Technology === 'All' ||
        itemTechList.includes(selectedMenuValues.Technology);
 
      const countryMatches =
        selectedMenuValues.Country === 'All' ||
        item.countryName === selectedMenuValues.Country;
 
      const platformMatches =
        activeAction === 'All' || item.platform === activeAction;
 
      return (
        industryMatches &&
        technologyMatches &&
        countryMatches &&
        platformMatches
      );
    });
  }, [activeAction, selectedMenuValues]);
 
  const handleMenuClick = (menuName) => {
    setActiveMenu((currentMenu) =>
      currentMenu === menuName ? null : menuName
    );
  };
 
  const handleMenuSelect = (menuName, option) => {
    setSelectedMenuValues((currentValues) => ({
      ...currentValues,
      [menuName]: option,
    }));
    setActiveMenu(null);
  };
 
  const handleActionClick = (actionName) => {
    setActiveAction(actionName);
  };
 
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
          menuClick={handleMenuClick}
          actionData={actionData}
          actionClick={handleActionClick}
          activeMenu={activeMenu}
          activeAction={activeAction}
          selectedMenuValues={selectedMenuValues}
          menuOptions={menuOptions}
          onMenuSelect={handleMenuSelect}
        />
 
        <FeatureDev
          title='Case Studies of all Projects'
          componentInfo={filteredCaseStudies}
          showList={true}
          isFrom={true}
          listStyle='none'
        />
 
        {filteredCaseStudies.length === 0 ? (
          <p className='portfolio-empty-state'>
            No case studies match the selected filters.
          </p>
        ) : null}
 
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