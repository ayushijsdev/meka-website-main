import React from 'react';
import FooterList from './FooterList';
import './Footer.scss';

const Footer = ({ padding, marginTop }) => {
  return (
    <footer
      className='footerContainer'
      style={{ marginTop: marginTop }}
    >
      <FooterList padding={padding} />
    </footer>
  );
};

export default Footer;
