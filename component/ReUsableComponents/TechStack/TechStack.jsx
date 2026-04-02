import React, { useEffect, useState } from 'react';
import './TechStack.scss';

import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

function TechStack({ heading, info, techData }) {
  const [selected, setSelected] = useState(0);
  const [iconselect, setIconselect] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(techData[selected].data);
  }, [selected]);

  function handleContent(i) {
    setSelected(selected === i ? selected : i);
  }
  function handleicon(i) {
    setIconselect(iconselect === i ? iconselect : i);
  }

  return (
    <>
      <div className='tech-stack-wrapper'>
        <div className='tech-stack-text-wrapper'>
          <h1 className='sub_header_font fw-6'>{heading}</h1>
          <div className='content_para-div'>
            <p className='content_para fw-4'>{info}</p>
          </div>
        </div>
        <div className='tech-tabs-scroll'>
          <div className='tech-stack-tabs'>
            {techData.map((item, i) => (
              <div
                className={`content_para fw-4 tabs ${
                  selected === i ? 'active' : ''
                }`}
                onClick={() => handleContent(i)}
                key={i}
              >
                {item.tabTitle}
              </div>
            ))}
          </div>
        </div>

        <div className='tech-state-content'>
          <div className='logo-content-wrapper'>
            <div className='logo-scroll'>
              <div className='logo-content'>
                {data.map((item, i) => (
                  <div
                    className='logo-wrapper'
                    key={i}
                  >
                    <h3 className='content_para fw-4'>{item.techName}</h3>

                    <div
                      className={`logo ${
                        iconselect === i ? 'iconactive' : 'iconactivehover'
                      }`}
                    >
                      <img
                        src={item.logo}
                        onClick={() => handleicon(i)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <>
              <div className='techdata-container'>
                {(data[iconselect]?.techData || []).map((item, i) => (
                  <div
                    className='techstack-content-wrapper'
                    key={i}
                  >
                    <div className='left-side'>
                      <h4 className='sub_part_header fw-6'>{item.techTitle}</h4>
                      <p className='content_para fw-4'>{item.techInfo}</p>
                      {/* <Buttons
                        whiteButton={true}
                        buttonWhiteName='Start here'
                      /> */}
                    </div>
                    <div className='right-side'>
                      {item.subData?.map((item, i) => (
                        <div key={i}>
                          <h4>{item.subDataTitle}</h4>
                          <h5 className='content_para fw-4'>
                            {item.subDataDesc}
                          </h5>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className='techdata-tablet-container'>
                {(data[iconselect]?.techData || []).map((item, i) => (
                  <div
                    className='techstack-content-wrapper'
                    key={i}
                  >
                    <div className='left-side'>
                      <h4 className='sub_part_header fw-6'>{item.techTitle}</h4>
                      <p className='content_para fw-4'>{item.techInfo}</p>
                    </div>
                    <div className='right-side'>
                      {item.subData?.map((item, i) => (
                        <div key={i}>
                          <h4>{item.subDataTitle}</h4>
                          <h5 className='content_para fw-4'>
                            {item.subDataDesc}
                          </h5>
                        </div>
                      ))}
                    </div>
                    <Buttons
                      whiteButton={true}
                      buttonWhiteName='Start here'
                    />
                  </div>
                ))}
              </div>
            </>
          </div>
        </div>
      </div>
    </>
  );
}

export default TechStack;
