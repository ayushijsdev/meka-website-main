import React from 'react';
import './PageContent.scss';
import { FaCheck } from 'react-icons/fa';
function PageContent({ title, infos }) {
  return (
    <div>
      <div className='pagecontent-wrapper'>
        <h2 className='content_para fw-4'>{title}</h2>
        <div className='contents-list'>
          {infos.map((info, index) => (
            <div
              className='content-list'
              key={index}
            >
              <FaCheck className='icon' />
              <h3 className='sub_part_header fw-4'>{info}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PageContent;
