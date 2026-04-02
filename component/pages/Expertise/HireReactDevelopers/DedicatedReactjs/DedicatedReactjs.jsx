import React from 'react';
import './DedicatedReactjs.scss';
import AdvantageHelpCard from 'component/pages/Service/CrossPlatformDevelopment/CrossPlatform/AdvantageOfCrossPlatform/AdvantageHelpCards/AdvantageHelpCard';
function DedicatedReactjs() {
  return (
    <div className='dedicatedreactjs-wrapper'>
      <div className='dedicatedreactjs-text-wrapper'>
        <h1 className='sub_header_font fw-6'>
          Dedicated React.js Developers That Solve Specific Issues
        </h1>
        <p className='content_para fw-4'>
          Our expert React.js developers add the most value to your projects
          through their knowledge, flexibility, and dependability. Select this
          model if your business needs:
        </p>
      </div>
      <div className='dedicatedreactjs-card-wrapper'>
        <AdvantageHelpCard
          name='Quickly improve your tech skills '
          number='1'
          info='When you need to, you can hire React.js developers and use them on projects of any size or level of difficulty.'
          extramainClassName='scalability'
          extranumberClassName='scalability-number'
        />
        <AdvantageHelpCard
          name='Scale without delays'
          number='2'
          info='Quickly grow your team without having to invest the time and money in internal hiring.’'
          extramainClassName='improve'
          extranumberClassName='improve-number'
        />
        <AdvantageHelpCard
          name='Access full project team'
          number='3'
          info='We offer every specialist you require, including developers, QA engineers, designers, analysts, and DevOps.'
          extramainClassName='professional'
          extranumberClassName='professional-number'
        />
        <AdvantageHelpCard
          name='Run a project with changing requirements'
          number='4'
          info='Our committed teams operate in flexible models, quickly adjusting to changing project requirements.'
          extramainClassName='requirement'
          extranumberClassName='requirement-number'
        />
      </div>
    </div>
  );
}

export default DedicatedReactjs;
