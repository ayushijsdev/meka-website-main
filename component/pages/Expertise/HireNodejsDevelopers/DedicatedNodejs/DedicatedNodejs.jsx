import React from 'react';
import './DedicatedNodejs.scss';
import AdvantageHelpCard from 'component/pages/Service/CrossPlatformDevelopment/CrossPlatform/AdvantageOfCrossPlatform/AdvantageHelpCards/AdvantageHelpCard';
function DedicatedNodejs() {
  return (
    <div className='dedicatednodejs-wrapper'>
      <div className='dedicatednodejs-text-wrapper'>
        <h1 className='sub_header_font fw-6'>
          Node JS Developers For Your Needs
        </h1>
        <p className='content_para fw-4'>
          Our Node.js developers know how to make a customer's product or
          business better by using fast backend solutions. You should choose
          these models if your company needs to:
        </p>
      </div>
      <div className='dedicatednodejs-card-wrapper'>
        <AdvantageHelpCard
          name='Improve tech expertise in a shortest time'
          number='1'
          info='Hire Node.js developers quickly and include them into any project, no matter how complicated it is.'
          extramainClassName='scalability'
          extranumberClassName='scalability-number'
        />
        <AdvantageHelpCard
          name='Scale up without the necessity to hire Flutter team'
          number='2'
          info='Make the most of your time and budget by hiring a Node developer or an entire engineering team while maintaining cost efficiency.'
          extramainClassName='improve'
          extranumberClassName='improve-number'
        />
        <AdvantageHelpCard
          name='Get all the professionals for your project'
          number='3'
          info='Here you can hire Node.js developers who will work on your project alone, or you can find a dedicated team. You can hire business analysts, DevOps, UX/UI designers, developers, and more from us.'
          extramainClassName='professional'
          extranumberClassName='professional-number'
        />
        <AdvantageHelpCard
          name='Use the advantages of cross-platform approach'
          number='4'
          info='The Node.js team builds strong, scalable backends by combining tried-and-true methods with new ways of doing things.'
          extramainClassName='requirement'
          extranumberClassName='requirement-number'
        />
      </div>
    </div>
  );
}

export default DedicatedNodejs;
