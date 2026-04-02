import React from 'react';
import './InternshipUiUxContent.scss';
import { firstrowcontent, secrowcontent } from './InternshipUiUxcontentdata';
import InternUiUxRightside from './InternshipUiUxRightside/InternshipUiUxRightside';
function InternshipReactContent() {
  return (
    <div className='internship-android-content-wrapper'>
      <div className='android-content-leftside'>
        <div className='first-para'>
          {firstrowcontent.map((info, i) => (
            <div key={i}>
              <p className='content_para fw-4'>{info}</p>
              <br />
            </div>
          ))}
        </div>
        <div className='second-para'>
          {secrowcontent.map((item, i) => (
            <div
              key={i}
              className='second-para-wrapper'
            >
              <h2 className='sub_part_header fw-6'>{item.title}</h2>
              {item.lists.map((list, i) => (
                <div key={i}>
                  <li className='content_para fw-4'>{list}</li>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className='content_para fw-4'>
          If you meet the requirements and are interested in this position,
          please send your resume for further consideration.
        </p>
      </div>
      <InternUiUxRightside />
    </div>
  );
}

export default InternshipReactContent;
