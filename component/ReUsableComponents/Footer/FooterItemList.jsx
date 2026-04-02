import React from 'react';
import {
  FooterItemListWrapper,
  footertabletwrapper,
  footerofctablet,
  footeremailtab,
} from './Footerdata/Footerdata';
import Link from 'next/link';
import './FooterItemList.scss';
import FooterMobileItemlist from './FooterMobileItemlist/FooterMobileItemlist';
function FooterItemList() {
  return (
    <>
      <div className='footeritemlist-container'>
        {FooterItemListWrapper?.map((item, index) => (
          <div
            key={index}
            className='TabViewFooter'
          >
            <h1 className='content_para fw-6'>
              <Link
                href={item.heading.href}
                style={{ color: '#ffff' }}
              >
                {item.heading.title}
              </Link>
            </h1>
            <ul>
              {item.subLists.map((subList, id) =>
                item.heading.title === 'Offices' ||
                item.heading.title === 'Emails' ? (
                  <li
                    key={id}
                    className='content_para fw-4'
                  >
                    {subList.title}
                  </li>
                ) : (
                  <Link
                    href={subList.href}
                    key={id}
                  >
                    <li className='content_para fw-4'>{subList.title}</li>
                  </Link>
                )
              )}
            </ul>
          </div>
        ))}
      </div>
      <div className='footeritem-tablet-wrapper'>
        <div className='footer-tab-link'>
          {footertabletwrapper.map((item, i) => (
            <div
              key={i}
              className='TabViewFooter'
            >
              <h1 className='content_para fw-6'>
                <Link
                  href={item.heading.href}
                  style={{ color: '#ffff' }}
                >
                  {item.heading.title}
                </Link>
              </h1>
              <ul>
                {item.subLists.map((subList, id) => (
                  <Link
                    href={subList.href}
                    key={id}
                  >
                    <li className='content_para fw-4'>{subList.title}</li>
                  </Link>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className='mail-ofcadd-wrapper'>
          {footerofctablet.map((item, i) => (
            <div
              key={i}
              className='TabViewFooter ofc'
            >
              <h1 className='content_para fw-6'>
                <Link
                  href={item.heading.href}
                  style={{ color: '#ffff' }}
                >
                  {item.heading.title}
                </Link>
              </h1>
              <ul>
                {item.subLists.map((subList, id) => (
                  <li
                    key={id}
                    className='content_para fw-4'
                  >
                    {subList.title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {footeremailtab.map((item, i) => (
            <div
              key={i}
              className='TabViewFooter mail-container'
            >
              <h1 className='content_para fw-6'>
                <Link
                  href={item.heading.href}
                  style={{ color: '#ffff' }}
                >
                  {item.heading.title}
                </Link>
              </h1>
              <div className='list'>
                {item.subLists.map((list, i) => (
                  <div
                    className='name-mail'
                    key={i}
                  >
                    <h2 className='content_para fw-6'>{list.name}</h2>
                    <h4 className='content_para fw-4'>{list.mail}</h4>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className='footermobile-wrapper'>
        <FooterMobileItemlist />
      </div>
    </>
  );
}

export default FooterItemList;
