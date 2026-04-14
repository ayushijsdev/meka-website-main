import React from 'react';
import './ConnectWithTeam.scss';
import { connectteamcontent } from './ConnectWithTeamData';

function ConnectWithTeam() {
  return (
    <div className='connectwithteamsec-wrapper'>
      <div className='connectteam-header-wrapper'>
        <h1 className='sub_header_font fw-6'>Connect with our Team</h1>
        <p className='content_para fw-4'>
          We'll contact you within a couple of hours to schedule a meeting to
          discuss your goals.
        </p>
      </div>
      <div className='connectteam-details'>
        {connectteamcontent.map((item, i) => (
          <div
            className='connectteam-detail-wrapper'
            key={i}
          >
            <div className='mailid-container'>
              <h3 className='content_para fw-6'>{item.question}</h3>
              <h4 className='content_para fw-4'>{item.mail}</h4>
            </div>
            <p className='content_para fw-4'>{item.info}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ConnectWithTeam;
