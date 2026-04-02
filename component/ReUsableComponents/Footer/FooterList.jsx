import React, { useState, useEffect } from 'react';
import FooterItemList from './FooterItemList';
import './FooterList.scss';
import { FaArrowUp } from 'react-icons/fa';

function FooterList({ padding }) {
  const [showArrow, setShowArrow] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (currentScroll === documentHeight - windowHeight) {
        setShowArrow(true);
        return;
      }
      if (currentScroll > lastScroll) {
        setShowArrow(false);
      } else if (currentScroll + windowHeight >= documentHeight) {
        setShowArrow(false);
      } else {
        setShowArrow(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScroll]);

  function handleArrowClick() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const currentYear = new Date().getFullYear();

  return (
    <div
      className='footerWrapper'
      style={{ padding: padding }}
    >
      <div className='footerContent'>
        <FooterItemList />
      </div>

      {showArrow && (
        <div
          className='uparrow'
          onClick={handleArrowClick}
        >
          <FaArrowUp />
        </div>
      )}

      <div className='socialDetails'>
        <div>
          <div className='socialDetailsMobView'>
            <h3 className='content_para'>Mekanism</h3>
            <div>
              <a
                href='https://www.instagram.com/mekanism_ms/#'
                target='_blank'
                rel='noopener noreferrer'
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                Instagram
              </a>
              <a
                href='https://www.linkedin.com/company/mekanism-electronics-pvtltd'
                target='_blank'
                rel='noopener noreferrer'
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className='siteDetails'>
            <h4 className='content_para'>
              ©Mekanism {currentYear}. All rights reserved
            </h4>
            <div>
              <p className='content_para'>Privacy Policy</p>
              <p className='content_para'>Cookies Policy</p>
              <p className='content_para'>Terms & Conditions</p>
            </div>
          </div>
        </div>
      </div>
      <div className='MobSocialDetails'>
        <div className='mobDetails'>
          <div>
            <h4 className='content_para'>Terms & Conditions</h4>
            <p className='m-0 content_para'>Privacy Policy</p>
          </div>
          <div>
            <p className='m-0 content_para'>
              ©{currentYear} all rights reserved
            </p>
            <p className='m-0 content_para'>Cookies Policy</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FooterList;
// import React, { useState, useEffect } from 'react';
// import FooterItemList from './FooterItemList';
// import './FooterList.scss';
// import { FaArrowUp } from 'react-icons/fa';

// function FooterList({ padding }) {
//   const [showArrow, setShowArrow] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScroll = window.scrollY;
//       const windowHeight = window.innerHeight;
//       const documentHeight = document.documentElement.scrollHeight;

//       // Show the arrow when scrolling up or at the bottom of the page
//       if (currentScroll > 0) {
//         setShowArrow(true);
//       } else if (currentScroll + windowHeight >= documentHeight) {
//         setShowArrow(true);
//       } else {
//         setShowArrow(false);
//       }
//     };

//     window.addEventListener('scroll', handleScroll);

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, []);

//   function handleArrowClick() {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   }

//   return (
//     <div
//       className='footerWrapper'
//       style={{ padding: padding }}
//     >
//       <div className='footerContent'>
//         <FooterItemList />
//       </div>

//       {showArrow && (
//         <div
//           className='uparrow'
//           onClick={handleArrowClick}
//         >
//           <FaArrowUp />
//         </div>
//       )}

//       <div className='socialDetails'>
//         <div>
//           <div className='socialDetailsMobView'>
//             <h3 className='content_para'>Mekanism</h3>
//             <div>
//               <p className='content_para'>Facebook</p>
//               <p className='content_para'>Instagram</p>
//               <p className='content_para'>Twitter</p>
//               <p className='content_para'>Dribbble</p>
//               <p className='content_para'>Linkedin</p>
//             </div>
//           </div>
//           <div className='siteDetails'>
//             <h4 className='content_para'>©2011-2023-all rights reserved</h4>
//             <div>
//               <p className='content_para'>Privacy Policy</p>
//               <p className='content_para'>Cookies Policy</p>
//               <p className='content_para'>Terms & Conditions</p>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className='MobSocialDetails'>
//         <div className='mobDetails'>
//           <div>
//             <h4 className='content_para'>Terms & Conditions</h4>
//             <p className='m-0 content_para'>Privacy Policy</p>
//           </div>
//           <div>
//             <p className='m-0 content_para'>©2011-2023-all rights reserved</p>
//             <p className='m-0 content_para'>Cookies Policy</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default FooterList;
