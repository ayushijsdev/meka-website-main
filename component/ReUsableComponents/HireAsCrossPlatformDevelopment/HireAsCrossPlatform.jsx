import React from 'react';
import './HireAsCrossPlatform.scss';
import MemberDetail from './MemberDetail/MemberDetail';
import DetailContent from './DetailContent/DetailContent';

function HireAsCrossPlatform({
  detailcontent,
  memberdetail,
  info,
  isinfo,
  extraClassName,
  fontWeight,
  fontSize,
  name,
  width,
}) {
  return (
    <div className='hireascrossplatform-wrapper'>
      <h1
        className='sub_header_font fw-6'
        style={{ width: width }}
      >
        {name}
      </h1>
      <p className='content_para fw-4 info'>{info}</p>
      <div className='memberdetailspart-container '>
        <MemberDetail memberdetail={memberdetail} />

        <DetailContent
          detailcontent={detailcontent}
          isinfo={isinfo}
          extraClassName={extraClassName}
          fontWeight={fontWeight}
          fontSize={fontSize}
        />
      </div>
    </div>
  );
}

export default HireAsCrossPlatform;
