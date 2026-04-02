import React from 'react';
import './CaseStudies.scss';
import { FaArrowRight } from 'react-icons/fa';
import Buttons from '../Buttons/Buttons';

const CaseStudiesCard = (props) => {
  const { isFrom, showList, item, listStyle, extraclass } = props;

  return (
    <div className='CaseStudiesWrapper'>
      <div className='CaseStudyData'>
        <div className='CaseStudyImage'>
          <img
            src={item.image}
            alt='CaseImg'
          />
        </div>
        <div className='caseStudyDetails'>
          {isFrom && (
            <div className='techInfo'>
              <p className='content_para'>{item.breadCrumbsOne}</p>
              <p className='content_para'>{item.breadCrumbsTwo}</p>
            </div>
          )}
          <h2 className='sub_part_header'>{item.title}</h2>
          <p className={`content_para CaseStudyObjectInfo ${extraclass}`}>
            {item.info}
          </p>
          {isFrom && (
            <>
              <div className={`country_details ${extraclass}`}>
                <p className='content_para'>{item.country}</p>
                <p className='content_para'>{item.countryName}</p>
              </div>

              <div className={`tech_details ${extraclass}`}>
                <p className='content_para'>{item.tech}</p>
                <p className='content_para'>{item.techName}</p>
              </div>
            </>
          )}

          {showList && (
            <ul>
              <li
                className='content_para_info'
                style={{ listStyle: listStyle }}
              >
                {item.listOne}
              </li>
              <li
                className='content_para_info'
                style={{ listStyle: listStyle }}
              >
                {item.listTwo}
              </li>
              <li
                className='content_para_info'
                style={{ listStyle: listStyle }}
              >
                {item.listThree}
              </li>
              <li
                className='content_para_info'
                style={{ listStyle: listStyle }}
              >
                {item.listForth}
              </li>
            </ul>
          )}

          <Buttons
            explorebtn={true}
            explorebtnName='Explore more'
            extraclass='explore-btn'
          />
        </div>
      </div>
    </div>
  );
};

export default CaseStudiesCard;
