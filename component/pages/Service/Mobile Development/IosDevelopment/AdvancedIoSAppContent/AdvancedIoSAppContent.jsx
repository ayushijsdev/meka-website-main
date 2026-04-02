import React from 'react';
import './AdvancedIoSAppContent.scss';
import AdvanceTechContent from '../../../../../ReUsableComponents/AdvanceTechnology/AdvanceTechContent';

const AdvancedIoSAppContent = ({
  title,
  detail,
  componentInfo,
  listStyle,
  islist,
  istext,
  iotapp,
  backgroundColor,
  isIndex,
}) => {
  return (
    <div
      className='AdvanceIoSAppContainer'
      style={{ backgroundColor: iotapp }}
    >
      <div className='Advanced-ios-app-content'>
        <div className='AdvanceIoSAppWrapper'>
          <h2 className='sub_header_font fw-6'>{title}</h2>
          <p className='content_para fw-4'>{detail}</p>
        </div>
        <AdvanceTechContent
          componentInfo={componentInfo}
          listStyle={listStyle}
          islist={islist}
          istext={istext}
          backgroundColor={backgroundColor}
          isIndex={isIndex}
        />
      </div>
    </div>
  );
};
export default AdvancedIoSAppContent;
