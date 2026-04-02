import React from 'react';
import {
  CaseIndustryConstant,
  CaseIndustryCustomer,
} from '../../../../component/ReUsableComponents/CoreIndustry/CoreIndustrydata';
import CoreIndustry from '../../../ReUsableComponents/CoreIndustry/CoreIndustry';
import './CaseIndustry.scss';

const CaseIndustry = () => {
  return (
    <>
      <div className='CoreExpertise'>
        <h1 className='sub_header_font'>Core industry expertise</h1>
        <p className='content_para'>
          Decade of experience accumulated in sophisticated web platforms,
          mobile applications, and complex systems in line with the latest
          industry trends.
        </p>
        <CoreIndustry
          componentInfoConstant={CaseIndustryConstant}
          componentInfoCustomer={CaseIndustryCustomer}
        />
      </div>
    </>
  );
};
export default CaseIndustry;
