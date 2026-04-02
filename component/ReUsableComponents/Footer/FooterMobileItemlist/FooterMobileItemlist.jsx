import React, { useState } from 'react';
import './FooterMobileItemlist.scss';
import {
  listitemtitle,
  itemcontent,
  ofcmobilecontent,
} from './FooterMobileitemData';
import Link from 'next/link';
function FooterMobileItemlist() {
  const [selected, setSelected] = useState(0);

  function handlename(index) {
    setSelected(selected === index ? index : index);
  }

  return (
    <>
      <div className='footermobilelist-container'>
        <div className='listitem-title-wrapper'>
          {listitemtitle.map((list, index) => (
            <div
              className='listitem-title '
              key={index}
              onClick={() => handlename(index)}
            >
              <Link
                href={list.href}
                style={{ color: '#ffff' }}
              >
                <h3
                  className={`listitem-title content_para fw-6 ${
                    selected === index ? 'active' : ''
                  }`}
                >
                  {list.list}
                </h3>
              </Link>
            </div>
          ))}
        </div>

        {selected !== null && (
          <div className='item-content-wrapper'>
            {itemcontent[selected].names.map((name, index) => (
              <Link
                href={name.href}
                style={{ color: '#ffff' }}
                key={index}
              >
                <h4 className='content_para fw-4'>{name.name}</h4>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className='ofc-contact-mobile-footer'>
        {ofcmobilecontent.map((item, i) => (
          <div
            className='mobile-ofc-footer'
            key={i}
          >
            <h2 className='content_para fw-6'>{item.header}</h2>

            {item.lists.map((item, i) => (
              <div
                className='icon-list'
                key={i}
              >
                {item.icon}
                <div className='lists-wrapper'>
                  {item.contents.map(({ list }, i) => (
                    <h5
                      className='content_para fw-4'
                      key={i}
                    >
                      {list}
                    </h5>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default FooterMobileItemlist;
