import React from 'react';
import './CrossPlatformAppName.scss';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
import Link from 'next/link';
function CrossPlatformAppName({ icon, name, info, buttonLink }) {
  return (
    <div className='crossappname-wrapper'>
      <div className='name-icon'>
        {icon}
        <h3 className='sub_part_header'>{name}</h3>
      </div>
      <p className='content_para'>{info}</p>
      <Link href={buttonLink}>
        <Buttons
          explorebtn={true}
          explorebtnName='Explore more'
        />
      </Link>
    </div>
  );
}

export default CrossPlatformAppName;
