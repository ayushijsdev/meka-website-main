import React, { useEffect, useState } from 'react';
import './DeploymentFlow.scss';
import DeploymentFlowDesign from './FlowDesign/DeploymentFlowDesign';
import DeploymentFlowLinks from './DeploymentFlowLinks/DeploymentFlowLinks';

function DeploymentFlow({ title, info }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const totalSlides = 7;
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const updateMaxTranslate = () => {
      setMaxTranslate(1320 - window.innerWidth);
    };

    updateMaxTranslate();
    window.addEventListener('resize', updateMaxTranslate);

    return () => window.removeEventListener('resize', updateMaxTranslate);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  const handleNext = () => {
    if (activeIndex < totalSlides - 1) {
      setActiveIndex((prevIndex) => prevIndex + 1);
    }
  };

  const transformX = isMounted ? activeIndex !== 0 ? `translateX(-${Math.min(
    maxTranslate,
    (activeIndex * 175) - (window.innerWidth / 2 - 175 / 2)
  )}px)` : 'translateX(0)' : 'translateX(0)';

  return (
    <div className='deploymentflow-wrapper'>
      <div className='deploymentflow-description'>
        <h1>{title}</h1>
        <p>{info}</p>
      </div>
      <div className='pre-next-container'>
        <button
          className='prev-button'
          onClick={handlePrev}
        >
          Pre
        </button>
        <h3>|</h3>
        <button
          className='next-button'
          onClick={handleNext}
        >
          Next
        </button>
      </div>

      <div className='number-box-slider'>
        <div
          className='deploymentflowdegine-wrapper'
          style={{
            transform: transformX,
          }}
        >
          <DeploymentFlowDesign number='01' color='#758aff' />
          <DeploymentFlowDesign number='02' color='#6c82ff' />
          <DeploymentFlowDesign number='03' color='#5972ff' />
          <DeploymentFlowDesign number='04' color='#4e69ff' />
          <DeploymentFlowDesign number='05' color='#4b67ff' />
          <DeploymentFlowDesign number='06' color='#4162ff' />
          <DeploymentFlowDesign number='07' color='#324ff1' />
          <div className='arrow'></div>
        </div>
      </div>
      <div className='deploymentlinks-wrapper'>
        <DeploymentFlowLinks
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          transformX={transformX}
          totalSlides={totalSlides}
        />
      </div>
    </div>
  );
}

export default DeploymentFlow;