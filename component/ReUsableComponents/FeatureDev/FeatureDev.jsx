import React from 'react';
import CaseStudiesDetails from '../CaseStudies/CaseStudiesDetails';
import './FeatureDev.scss';

const FeatureDev = ({
  componentInfo,
  isFrom,
  showList,
  listStyle,
  title,
  detail,
  isLearn,
  extraclass,
}) => {
  return (
    <>
      <div className='FeatureContainer'>
        <div className='feature-text-wrapper'>
          <h2 className='sub_header_font'>{title}</h2>
          <h2 className='sub_header_font title-small'>Case Studies</h2>
          <p className='content_para'>{detail}</p>
        </div>
        <CaseStudiesDetails
          componentInfo={componentInfo}
          isFrom={isFrom}
          showList={showList}
          listStyle={listStyle}
          isLearn={isLearn}
          extraclass={extraclass}
        />
      </div>
    </>
  );
};

export default FeatureDev;
