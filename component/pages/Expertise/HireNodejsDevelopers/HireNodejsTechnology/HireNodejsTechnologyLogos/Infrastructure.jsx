import React from 'react';

function Infrastructure({ infrastructure }) {
  return (
    <div>
      {infrastructure.map((item, index) => (
        <div
          className='first-row'
          key={index}
        >
          <h3 className='sub_part_header fw-4'>{item.techname}</h3>
          <div className='logos'>
            {item.imgs.map((logo, i) => (
              <div
                key={i}
                className='logo-tech'
              >
                <div className='logo'>
                  <img src={logo.img} />
                </div>
                <h4 className='content_para fw-4'>{logo.technology}</h4>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Infrastructure;
