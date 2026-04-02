import React, { useState, useEffect } from 'react';
import './DeploymentFlowLinks.scss';
import DescoveryPhase from './FlowLinkContent/RoughEstimation';
import FirstContent from './FlowLinkContent/FeatureBreackdown';
import UiUx from './FlowLinkContent/Team';
import DevelopmentProcess from './FlowLinkContent/Concept';
import QA from './FlowLinkContent/Specification';
import Deployment from './FlowLinkContent/Wireframes';
import Support from './FlowLinkContent/Detail';

function DeploymentFlowLinks({ activeIndex, transformX }) {
  const [activeSection, setActiveSection] = useState('Initial Touchpoint');

  useEffect(() => {
    const sections = [
      'Feature breakdown list',
      'Rough estimation',
      'Team composition',
      'Concept creation',
      'Specification',
      'Wireframes',
      'Detailed estimation',
    ];

    setActiveSection(sections[activeIndex]);
  }, [activeIndex]);

  const items = [
    'Feature breakdown list',
    'Rough estimation',
    'Team composition',
    'Concept creation',
    'Specification',
    'Wireframes',
    'Detailed estimation',
  ];

  const handleSectionClick = (section) => {
    setActiveSection(section === activeSection ? null : section);
  };

  return (
    <div className='flowlink-wrapper'>
      <div
        className='flowlink'
        style={{ transform: transformX }}
      >
        {items.map((item) => (
          <h3
            key={item}
            onClick={() => handleSectionClick(item)}
            className={activeSection === item ? 'active' : ''}
          >
            {item}
          </h3>
        ))}
      </div>

      <div className='content-wrapper'>
        {items.map((item) => (
          <div key={item}>
            {activeSection === item && (
              <>
                {item === 'Feature breakdown list' && <FirstContent />}
                {item === 'Rough estimation' && <DescoveryPhase />}
                {item === 'Team composition' && <UiUx />}
                {item === 'Concept creation' && <DevelopmentProcess />}
                {item === 'Specification' && <QA />}
                {item === 'Wireframes' && <Deployment />}
                {item === 'Detailed estimation' && <Support />}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeploymentFlowLinks;
