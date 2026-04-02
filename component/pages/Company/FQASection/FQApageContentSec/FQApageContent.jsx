import React from 'react';
import './FQApageContent.scss';
import FqaPageleftcontent from './FqaPageleftcontent/FqaPageleftcontent';
import { fqa } from './FqaPageleftcontent/Fqapagedata';
import FqaPageRightcontent from './FqaPageRightcontent/FqaPageRightcontent';
import { rightsidedata } from './FqaPageRightcontent/FqaRightsidedata';
function FQApageContent() {
  return (
    <div className='fqapage-content-wrapper'>
      <FqaPageleftcontent FQApageContents={fqa} />
      <FqaPageRightcontent contents={rightsidedata} />
    </div>
  );
}

export default FQApageContent;
