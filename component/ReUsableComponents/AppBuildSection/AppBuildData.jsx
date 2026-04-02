import React, { useState } from 'react';
import './AppBuildData.scss';
import Buttons from '../Buttons/Buttons';

const AppBuildData = ({ isButton, contentData, tabs }) => {
  const [tab, setTab] = useState('01');

  return (
    <div className='ApplicationDetailing'>
      <div className='AppWidth'>
        <div className='appitem-container'>
          <div className='appItems'>
            {tabs?.map((item, index) => (
              <p
                key={index}
                className={`content_para ${
                  tab === item.id ? 'appItemActive' : ''
                }`}
                onClick={() => setTab(item?.id)}
              >
                {item.name}
              </p>
            ))}
          </div>
        </div>
        <div>
          {contentData.map((item, i) => (
            <div
              key={i}
              className='contentContainer'
            >
              {tab === item.id && (
                <>
                  <div
                    key={item.id}
                    className='developInfo'
                  >
                    <p className='content_para'>{item.info}</p>
                    {/* {isButton && (
                      <Buttons
                        explorebtn={true}
                        explorebtnName={item.button}
                      />
                    )} */}
                  </div>
                  <div className='developAvgTime'>
                    <div>
                      <h3 className='sub_header_font fw-4'>{item.hours}</h3>
                      <p className='content_para'>{item.hrsInfo}</p>
                    </div>
                    <div>
                      <h3 className='sub_header_font fw-4'>{item.months}</h3>
                      <p className='content_para'>{item.monthInfo}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppBuildData;
