import React from 'react';
import './DiscoveryPhase.scss';
import TitleBar from '../../../ReUsableComponents/TitleBar/TitleBar';
import { Discovery } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import PageContent from 'component/ReUsableComponents/PageContent/PageContent';
import { Discoverydata } from 'component/ReUsableComponents/PageContent/PageContentdata';
import DiscoveryPhaseValue from './DiscoveryPhaseValue/DiscoveryPhaseValue';
import SDLC from './SDLC/SDLC';
import BookConsultaionSection from '../../../ReUsableComponents/BookConsultaionSection/BookConsultaionSection';
import { discoveryproject } from '../../../../component/ReUsableComponents/BookConsultaionSection/buildproject';
import TechChallenge from 'component/ReUsableComponents/TechChallenges/TechChallenge';
import { discoveryTechChallenge } from 'component/ReUsableComponents/TechChallenges/techchallengedata';
import QuestionSection from '../../../ReUsableComponents/QuestionSection/QuestionSection';
import { discoveryFqa } from '../../../../component/ReUsableComponents/QuestionSection/Questions/FQA';
import DeploymentFlow from './DeploymentFlow/DeploymentFlow';
import DiscoveryExpert from './DeploymentFlow/DiscoveryExpert/DiscoveryExpert';
import NeedDiscoveryPhase from './NeedDiscoveryPhase/NeedDiscoveryPhase';
import { discoverydata } from './NeedDiscoveryPhase/NeedDiscoveryData';
import PhaseDeliverables from './PhaseDeliverables/PhaseDeliverables';
import { deliverablesdata } from './PhaseDeliverables/DeliverablesData';
import ProductProcess from './ProductProcess/ProductProcess';
import { discoveryphasedata } from './DiscoveryPhaseValue/DiscoveryValueCard/DiscoveryCardContant';

function DiscoveryPhase() {
  return (
    <div>
      <TitleBar
        heroSection={Discovery}
        extraClassName='discovery-header'
        isFromArrow={false}
        isToArrow={true}
        isImage={false}
        isButton={true}
        isInfo={true}
      />
      <div className='Discovery-container'>
        {Discoverydata.map((data, i) => (
          <PageContent
            key={i}
            {...data}
          />
        ))}
        <DiscoveryPhaseValue
          title='Discovery phase value'
          info="With Mekanism's discovery services, you can organize project requirements into a more effective plan that accelerates development and improves the end product."
          discoveryphasedata={discoveryphasedata}
        />
        <SDLC />
        <ProductProcess />
        <DiscoveryExpert />

        <PhaseDeliverables btns={deliverablesdata} />
        {discoverydata.map((data, i) => (
          <NeedDiscoveryPhase
            {...data}
            key={i}
            isCheck={true}
          />
        ))}
        {discoveryproject.map((data, i) => (
          <BookConsultaionSection
            key={i}
            {...data}
          />
        ))}
        <DeploymentFlow
          title='Discovery phase includes'
          info='Discovery is about learning everything about your project. We start with a solid technical and design foundation that meets your needs, allowing us to provide a precise project timeline and cost estimate.'
        />
        <TechChallenge ServicePageTechChallenge={discoveryTechChallenge} />
        <QuestionSection
          title='Questions you may have'
          info="If you still have discovery-related questions, we're here to explain the most common one."
          fqa={discoveryFqa}
        />
      </div>
    </div>
  );
}

export default DiscoveryPhase;
