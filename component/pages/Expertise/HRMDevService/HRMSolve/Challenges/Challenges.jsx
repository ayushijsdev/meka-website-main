import React from 'react';
import './Challenges.scss';
function Challenges({ title, detail, isline, lists, islist }) {
  return (
    <>
      <div className='challenges-wrapper'>
        <h3 className='sub_part_header fw-6'>{title}</h3>
        <div className='detail-list'>
          <p className='content_para'>{detail}</p>
          <ul>
            {islist && lists && lists.map((list, i) => <li key={i}>{list}</li>)}
          </ul>
        </div>
      </div>
      {isline && <div className='line'></div>}
    </>
  );
}

export default Challenges;
