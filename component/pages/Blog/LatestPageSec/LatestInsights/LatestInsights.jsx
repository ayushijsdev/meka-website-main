import React from 'react';
import './LatestInsights.scss';
import { FaSearch } from 'react-icons/fa';
function LatestInsights({ insightscontent, isheadingtablet, isheading }) {
  return (
    <>
      <div className='Latest-insights-wrapper'>
        {insightscontent.map((item, i) => (
          <div
            className='insights-content-wrapper'
            key={i}
          >
            {isheading && <h1 className='header_font fw-6'>{item.heading}</h1>}
            <div className='insights-details'>
              {item.insightdetail.map(
                ({ img, title, point, date, info, i }) => (
                  <div
                    className='insights-detail-wrapper'
                    key={i}
                  >
                    <img src={img} />
                    <div className='insight-right-side-detail'>
                      <div className='title-date'>
                        <h3 className='content_para fw-4'>{point}</h3>
                        <h4 className='content_para fw-4'>{date}</h4>
                      </div>
                      <h2 className='sub_part_header fw-4'>{title}</h2>
                      <p className='content_para fw-4'>{info}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        ))}
      </div>
      {/* tablet view */}
      <div className='Latest-insights-wrapper-tablet'>
        {insightscontent.map((item, i) => (
          <div
            className='insights-content-wrapper'
            key={i}
          >
            {isheadingtablet && (
              <div className='header-wrapper'>
                <h1 className='header_font fw-6'>{item.heading}</h1>
                <div className='searchbar'>
                  <FaSearch className='i' />
                  <input
                    type='text'
                    name='text'
                    id='text'
                    placeholder='Search'
                  />
                </div>
              </div>
            )}

            <div className='insights-details'>
              {item.insightdetail.map(({ img, title, point, date, i }) => (
                <div
                  className='insights-detail-wrapper'
                  key={i}
                >
                  <div className='insight-right-side-detail'>
                    <div className='title-date'>
                      <h3 className='content_para fw-4'>{point}</h3>
                      <h2 className='sub_part_header fw-4'>{title}</h2>{' '}
                      <h4 className='content_para fw-4'>{date}</h4>
                    </div>
                    <img src={img} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default LatestInsights;
