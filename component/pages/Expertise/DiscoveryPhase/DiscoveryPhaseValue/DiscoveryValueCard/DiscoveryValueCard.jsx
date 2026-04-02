import React from 'react';
import './DiscoveryValueCard.scss';
import Link from 'next/link';
function DiscoveryValueCard({ title, info, btnName, btnLink }) {
  return (
    <div className='discovery-card-wrapper'>
      <div className='card-text'>
        <h1 className='sub_part_header fw-6'>{title}</h1>
        <p className='content_para'>{info}</p>
      </div>
      <Link
        href={btnLink}
        target='_blank'
      >
        <button className='content_para'>{btnName}</button>
      </Link>
    </div>
  );
}

export default DiscoveryValueCard;
