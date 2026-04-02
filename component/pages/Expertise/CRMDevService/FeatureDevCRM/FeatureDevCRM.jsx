import React from 'react';
import './FeatureDevCRM.scss';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function FeatureDevCRM({ contents, islinks, isbutton, isinfo, title, info }) {
  return (
    <div className='FeatureDevCrm-wrapper'>
      <div className='devcrm-text-wrapper'>
        <h2 className='sub_header_font fw-6'>{title}</h2>
        <p className='content_para'>{info}</p>
      </div>
      {contents.map((item, index) => (
        <div
          className='devcrm-box-wrapper'
          key={index}
        >
          <img
            src={item.img}
            alt='caseindusrtry'
          />
          <div
            className='devrem-content'
            key={index}
          >
            <h1 className='sub_part_header fw-6'>{item.title}</h1>
            {isinfo && <p className='content-para-info'>{item.info}</p>}
            <div className='name-info-wrapper'>
              {item.infos.map(({ name, info }, index) => (
                <React.Fragment key={index}>
                  <h2 className='content_para_info fw-6'>{name}</h2>
                  <p className='content_para_info '>{info}</p>
                  {/* <h3 className='content_para fw-4'>{tabletinfo}</h3> */}
                </React.Fragment>
              ))}
            </div>
            {islinks && (
              <div className='header-contant-wrapper'>
                {item.links.map(({ header, contant }, index) => (
                  <React.Fragment key={index}>
                    <div className='header-contant'>
                      <h2 className='content_para_info fw-6'>{header}</h2>
                      <p className='content_para_info '>{contant}</p>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}
            {isbutton && (
              <Buttons
                explorebtn={true}
                explorebtnName='Explore more'
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeatureDevCRM;
