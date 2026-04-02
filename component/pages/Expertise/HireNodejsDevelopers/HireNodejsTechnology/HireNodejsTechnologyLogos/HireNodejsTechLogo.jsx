import React from 'react';
import './HireNodejsTechLogo.scss';
import Framework from './Framework';
import {
  architecture,
  biling,
  database,
  framework,
  infrastructure,
  notification,
  orm,
  other,
} from './HireNodejsTechdata';
import Notification from './Notification';
import Database from './Database';
import Other from './Other';
import Orm from './Orm';
import Infrastructure from './Infrastructure';
import Aarchitecture from './Aarchitecture';
import Biling from './Biling';
function HireNodejsTechLogo() {
  return (
    <div className='nodejstechlogo-wrapper'>
      <div className='nodejstechlogo-leftside'>
        <div className='freamwork-orm'>
          <Framework framework={framework} />
          <Orm orm={orm} />
        </div>
        <Notification notification={notification} />
        <Database database={database} />
        <Other other={other} />
      </div>
      <div className='nodejstechlogo-rightside'>
        <Infrastructure infrastructure={infrastructure} />
        <Aarchitecture architecture={architecture} />
        <Biling biling={biling} />
      </div>
    </div>
  );
}

export default HireNodejsTechLogo;
