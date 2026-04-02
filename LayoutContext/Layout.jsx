import React from 'react';
import { useRouter } from 'next/router';
import BusinessContactInfo from 'component/ReUsableComponents/Footer/BusinessContactInfo/BusinessContactInfo';
import Footer from 'component/ReUsableComponents/Footer/Footer';

const Layout = ({ children }) => {
  const router = useRouter();

  return (
    <main>
      {/* <TitleBar /> */}
      {children}
      {router.route == '/contactus' ? '' : <BusinessContactInfo />}

      {router.route == '/contactus' ? (
        <Footer
          padding='1px 24px 40px 24px'
          marginTop='0px'
        />
      ) : (
        <Footer />
      )}
    </main>
  );
};

export default Layout;

