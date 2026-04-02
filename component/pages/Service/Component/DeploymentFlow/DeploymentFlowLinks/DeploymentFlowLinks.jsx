import React, { useState, useEffect } from 'react';
import './DeploymentFlowLinks.scss';
import DescoveryPhase from './FlowLinkContent/DescoveryPhase';
import FirstContent from './FlowLinkContent/FirstContent';
import UiUx from './FlowLinkContent/UiUx';
import DevelopmentProcess from './FlowLinkContent/DevelopmentProcess';
import QA from './FlowLinkContent/QA';
import Deployment from './FlowLinkContent/Deployment';
import Support from './FlowLinkContent/Support';

function DeploymentFlowLinks({ activeIndex, transformX }) {
  const [activeSection, setActiveSection] = useState('Initial Touchpoint');

  useEffect(() => {
    const sections = [
      'Initial Touchpoint',
      'Project Inception',
      'UI/UX Design and Development',
      'Programming Phase',
      'Quality Assurance and Testing',
      'Go-Live Phase',
      'Ongoing Support',
    ];

    setActiveSection(sections[activeIndex]);
  }, [activeIndex]);

  const items = [
    'Initial Touchpoint',
    'Project Inception',
    'UI/UX Design and Development',
    'Programming Phase',
    'Quality Assurance and Testing',
    'Go-Live Phase',
    'Ongoing Support',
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
                {item === 'Initial Touchpoint' && <FirstContent />}
                {item === 'Project Inception' && <DescoveryPhase />}
                {item === 'UI/UX Design and Development' && <UiUx />}
                {item === 'Programming Phase' && <DevelopmentProcess />}
                {item === 'Quality Assurance and Testing' && <QA />}
                {item === 'Go-Live Phase' && <Deployment />}
                {item === 'Ongoing Support' && <Support />}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeploymentFlowLinks;
