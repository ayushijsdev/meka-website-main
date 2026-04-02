import React, { useState } from 'react';
import './FqaPageRightcontent.scss';

function FqaPageRightcontent({ contents }) {
  const [selected, setSelected] = useState(null);
  const handleclick = (index) => {
    setSelected(selected === index ? null : index);
  };

  return (
    <div className='fqapage-rightside-wrapper'>
      <h1 className='sub_part_header fw-6'>Contents</h1>
      <div className='rightside-info'>
        {contents.map((item, index) => (
          <div key={index}>
            <div
              className={`right-side-contents ${
                selected === index ? 'active' : ''
              }`}
              onClick={() => handleclick(index)}
            >
              <span className='dot'></span>
              <h3 className='content_para fw-4'>{item.heading}</h3>
            </div>
            <div className='content-lists'>
              {selected == index && (
                <>
                  {item.lists.map((list, i) => (
                    <div
                      className='content-list'
                      key={i}
                    >
                      <span className='dot1'></span>
                      <h4 className='content_para fw-4'>{list}</h4>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FqaPageRightcontent;
