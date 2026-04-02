import React from 'react';
import Statemanagment from './Statemanagment';
import './Hirefluttertechlogo.scss';
import {
  cicd,
  database,
  maps,
  network,
  other,
  paytms,
  route,
  statemanagment,
} from './Hirefluttertechdata';
import Database from './Database';
import Network from './Network';
import CiCd from './CiCd';
import Routing from './Routing';
import Maps from './Maps';
import Paytms from './Paytms';
import Other from './Other';

function Hirefluttertechlogos() {
  return (
    <div className='reactjstechlogo-wrapper'>
      <div className='reactjstechlogo-leftside'>
        <Statemanagment statemanage={statemanagment} />
        <Database database={database} />
        <Network network={network} />
        <CiCd cicd={cicd} />
      </div>
      <div className='reactjstechlogo-rightside'>
        <Routing route={route} />
        <Maps maps={maps} />
        <Paytms paytms={paytms} />
        <Other other={other} />
      </div>
    </div>
  );
}

export default Hirefluttertechlogos;
