import React from 'react';
import './ReactTechnologylogo.scss';
import Routing from './Routing';
import {
  appsetup,
  forms,
  framework,
  misc,
  routing,
  statemanage,
  testing,
  uicomponent,
} from './ReactjsTechnologylogodata';
import Appsetup from './Appsetup';
import Statemanagment from './Statemanagment';
import Uicomponent from './Uicomponent';
import Framework from './Framework';
import Testing from './Testing';
import Misc from './Misc';
import Forms from './Forms';
function ReactjsTechnologylogo() {
  return (
    <div className='reactjstechlogo-wrapper'>
      <div className='reactjstechlogo-leftside'>
        <div className='primary-logos'>
          <Appsetup appsetup={appsetup} />
          <Routing routing={routing} />
        </div>

        <div className='primary-logos'>
          <Framework framework={framework} />
          <Testing testing={testing} />
        </div>
      </div>

      <div className='reactjstechlogo-leftside'>
        <div className='primary-logos'>
          <Statemanagment statemanage={statemanage} />
        </div>

        <div className='primary-logos'>
          <Misc misc={misc} />
        </div>
      </div>

      <div className='reactjstechlogo-leftside'>
        <div className='primary-logos'>
          <Uicomponent Uicomponent={uicomponent} />
        </div>

        <div className='primary-logos'>
          <Forms forms={forms} />
        </div>
      </div>

      <div className='reactjs-logo-tabletside'>
        <div className='primary-logos'>
          <Appsetup appsetup={appsetup} />
          <Routing routing={routing} />
        </div>

        <div className='primary-logos'>
          <Framework framework={framework} />
          <Testing testing={testing} />
        </div>

        <div className='primary-logos'>
          <Statemanagment statemanage={statemanage} />
        </div>

        <Misc misc={misc} />

        <Uicomponent Uicomponent={uicomponent} />

        <Forms forms={forms} />
      </div>
    </div>
  );
}

export default ReactjsTechnologylogo;
