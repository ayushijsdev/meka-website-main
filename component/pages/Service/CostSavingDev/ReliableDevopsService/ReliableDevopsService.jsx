import React from 'react';
import './ReliableDevopsService.scss';
function ReliableDevopsService({
  devcontant,
  title,
  detail,
  extraclassname,
  istext,
  islink,
  className,
  colorClassname,
}) {
  return (
    <div className={`${className}`}>
      <div className='reliabledevops-wrapper'>
        <div className={`reliabledevops-text-wrapper ${colorClassname}`}>
          <h2 className={`sub_header_font fw-6 ${colorClassname}`}>{title}</h2>
          <p className='content_para'>{detail}</p>
        </div>
        <div className='reliabledevops-contants'>
          {devcontant.map((item, index) => (
            <div
              className='reliabledevops-contant'
              key={index}
            >
              {islink && (
                <ul className={`sub_part_header fw-6 ${colorClassname}`}>
                  {item.title}
                  {item.lists.map((list, i) => (
                    <li
                      key={i}
                      className={`content_para fw-4 ${
                        (extraclassname, colorClassname)
                      }`}
                    >
                      {list}
                    </li>
                  ))}
                </ul>
              )}
              {istext && (
                <>
                  <h2 className={`sub_part_header fw-6 ${colorClassname}`}>
                    {item.title}
                  </h2>
                  <h3 className={`content_para fw-4 ${colorClassname}`}>
                    {item.detail}
                  </h3>
                </>
              )}
              <div className='img-wrapper'>
                <img
                  src={item.devopsimg}
                  className='devopsimg'
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ReliableDevopsService;
