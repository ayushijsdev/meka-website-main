import React from 'react';
import './DesignForMobileCard.scss';
import { FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';
// import img1 from './../../../../../../assets/images/designcard1.png';
function DesignForMobileCard({ img, title, detail, buttonname, buttonLink }) {
  return (
    <div className='Designcard-wrapper'>
      <img src={img} />
      <div className='card-text-wrapper'>
        <h3 className='sub_part_header fw-6'>{title}</h3>
        <p className='content_para fw-4'>{detail}</p>
        <Link
          href={buttonLink}
          target='_blank'
        >
          <button>
            {buttonname} <FaArrowRight className='svg' />
          </button>
        </Link>
      </div>
    </div>
  );
}

export default DesignForMobileCard;
