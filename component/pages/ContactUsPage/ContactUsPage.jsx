import React from 'react';
import './ContactUsPage.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { aboutcontactusdetail } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import ConnectWithTeam from 'component/pages/ContactUsPage/ConnectWithTeam/ConnectWithTeam';
import OurOffice from 'component/pages/ContactUsPage/OurOffice/OurOffice';
function ContactUs() {
  return (
    <>
      <>
        <TitleBar
          heroSection={aboutcontactusdetail}
          extraClassName='contactus-header'
        />
        <div className='aboutus-container'>
          <ConnectWithTeam />
          <OurOffice />
        </div>
      </>
    </>
  );
}

export default ContactUs;
