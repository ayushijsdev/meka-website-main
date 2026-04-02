import React from 'react';
import './AdvantageOfCrossPlatform.scss';
import AdvantageHelpCard from './AdvantageHelpCards/AdvantageHelpCard';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

function AdvantageOfCrossPlatform() {
  return (
    <div>
      <div className='advantageofcross-wrapper'>
        <div className='advantageofcross-leftpart'>
          <h1 className='sub_header_font fw-6'>
            Benefits of Choosing Cross-Platform App Development
          </h1>
          <p className='content_para fw-4'>
            Explore the benefits of our cross-platform mobile app development
            service: Customized solutions for mobile, smart TVs, wearables, and
            other platforms, designed to integrate seamlessly with your existing
            business operations, with options for updates and rebuilds as
            required
          </p>
          {/* <Buttons
            explorebtn={true}
            explorebtnName='Explore more'
          /> */}
        </div>
        <div className='advantagecards-wrapper'>
          <AdvantageHelpCard
            name='Scalability in cross-platform environments'
            number='1'
            info='Shared app logic for targeting multiple platforms, achieving up to 80% code reuse'
            extramainClassName='scalability'
            extranumberClassName='scalability-number'
          />
          <AdvantageHelpCard
            name='Faster go-to-market'
            number='2'
            info='Achieve 20-40% time savings in both app creation and deployment to stores while using fewer resources than two native approaches.'
            extramainClassName='quicker'
            extranumberClassName='quicker-number'
          />
          <AdvantageHelpCard
            name='Cost-effectiveness in development'
            number='3'
            info='Mobile development services across platforms engineered to economize project budgets while preserving feature completeness and native UI quality.'
            extramainClassName='reduced'
            extranumberClassName='reduced-number'
          />
        </div>
      </div>
    </div>
  );
}

export default AdvantageOfCrossPlatform;
