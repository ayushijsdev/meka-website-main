import React from 'react';
import './LatestPageSec.scss';
import LatestInsights from './LatestInsights/LatestInsights';
import {
  insightdata,
  latestinsightdata2,
  latestinsightdata3,
  latestinsightdata4,
} from './LatestInsights/Latestinsightsdata';
import DeliveryProcess from './DeliveryProcess/DeliveryProcess';
import SubscribeBlog from './SubscribeBlog/SubscribeBlog';
import DownloadEbook from './DownloadEbook/DownloadEbook';
function LatestPageSec() {
  return (
    <div className='latest-container'>
      <LatestInsights
        insightscontent={insightdata}
        isheadingtablet={true}
        isheading={true}
      />
      <DeliveryProcess />
      <LatestInsights
        insightscontent={latestinsightdata2}
        isheadingtablet={false}
        isheading={false}
      />
      <SubscribeBlog />
      <LatestInsights
        insightscontent={latestinsightdata3}
        isheadingtablet={false}
        isheading={false}
      />
      <DownloadEbook />
      <LatestInsights
        insightscontent={latestinsightdata4}
        isheadingtablet={false}
        isheading={false}
      />
    </div>
  );
}

export default LatestPageSec;
