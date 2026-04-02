import React from 'react';
import './CTOHelpSection.scss';
function CTOHelpSection({
  header,
  info,
  title1,
  listcontent,
  title2,
  listcontentrightside,
}) {
  return (
    <div>
      <div className='cto-help-container'>
        <div className='ctohelp-text-wrapper'>
          <h1 className='sub_header_font'>{header}</h1>
          <p className='content_para'>{info}</p>
        </div>

        <div className='help-content-wrapper'>
          <div className='help-content'>
            <h2 className='sub_header_font fw-6'>{title1}</h2>
            {listcontent.map((list, i) => (
              <div key={i}>
                <h3 className='sub_part_header fw-6'>{list.name}</h3>
                <ul>
                  {list.lists.map((listname) => (
                    <li className='content_para fw-4'>{listname}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className='line'></div>
          <div className='help-content'>
            <h2 className='sub_header_font fw-6'>{title2}</h2>
            {listcontentrightside.map((list, i) => (
              <div key={i}>
                <h3 className='sub_part_header fw-6'>{list.name}</h3>
                <ul>
                  {list.lists.map((listname, i) => (
                    <li
                      className='content_para fw-4'
                      key={i}
                    >
                      {listname}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CTOHelpSection;
