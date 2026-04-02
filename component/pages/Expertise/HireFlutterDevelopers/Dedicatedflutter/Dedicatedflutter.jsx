import React from 'react';
import './Dedicatedflutter.scss';
import AdvantageHelpCard from 'component/pages/Service/CrossPlatformDevelopment/CrossPlatform/AdvantageOfCrossPlatform/AdvantageHelpCards/AdvantageHelpCard';
function Dedicatedflutter() {
  return (
    <div className='dedicatedreactjs-wrapper'>
      <div className='dedicatedreactjs-text-wrapper'>
        <h1 className='sub_header_font fw-6'>
          Flutter Developers For Your Needs
        </h1>
        <p className='content_para fw-4'>
          Our Flutter experts help you reach the full potential of
          cross-platform development. Partner with us if your business needs to:
        </p>
      </div>
      <div className='dedicatedreactjs-card-wrapper'>
        <AdvantageHelpCard
          name='Improve tech expertise in a shortest time'
          number='1'
          info='You can hire skilled Flutter developers on demand and add them to your project right away. no matter the industry or complexity.'
          extramainClassName='scalability'
          extranumberClassName='scalability-number'
        />
        <AdvantageHelpCard
          name='Scale up without the necessity to hire Flutter team'
          number='2'
          info='You can efficiently grow your business by hiring just one Flutter app programmer instead of building a whole team in-house.'
          extramainClassName='improve'
          extranumberClassName='improve-number'
        />
        <AdvantageHelpCard
          name='Get all the professionals for your project'
          number='3'
          info='Bring together business analysts, DevOps specialists, UI/UX designers, software engineers, and QA specialists in one location.'
          extramainClassName='professional'
          extranumberClassName='professional-number'
        />
        <AdvantageHelpCard
          name='Use the advantages of cross-platform approach'
          number='4'
          info='You can make high-performance apps that look and work like native apps from a single codebase. This will cut costs and speed up time to market.'
          extramainClassName='requirement'
          extranumberClassName='requirement-number'
        />
      </div>
    </div>
  );
}

export default Dedicatedflutter;
