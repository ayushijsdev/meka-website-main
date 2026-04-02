import React, { useEffect, useState } from 'react';
import './Blog.scss';
import TitleBar from 'component/ReUsableComponents/TitleBar/TitleBar';
import { blogsectiondetail } from 'component/ReUsableComponents/TitleBar/TitleBardata';
import BlogPagesNavbar from './BlogPagesNavbar/BlogPagesNavbar';
import LatestPageSec from './LatestPageSec/LatestPageSec';
import Navbar from 'component/ReUsableComponents/TitleBar/Header/Navbar';
import ClientGuide from './ClientGuide/ClientGuide';
import Technologies from './Technologies/Technologies';
import UiUxDesignBlog from './UiUxDegineBlog/UiUxDesignBlog';
import CaseStudies from './CaseStudies/CaseStudies';
import Mekanisam from './Mekanisam/Mekanisam';
import { useRouter } from 'next/router';
function Blog() {
  const [selected, setSelected] = useState('latest');
  const router = useRouter();
  useEffect(() => {
    if (router.query.slug) {
      console.log(' ===>', router.query.slug);
      setSelected(router.query.slug);
    }
  }, [router]);

  return (
    <>
      {selected && (
        <div className='pages-in-blog'>
          <TitleBar
            heroSection={blogsectiondetail}
            extraClassName='blog-header'
          />

          <BlogPagesNavbar
            selected={selected}
            setSelected={setSelected}
          />
          {selected === 'latest' && <LatestPageSec />}
          {selected === 'client_guides' && <ClientGuide />}
          {selected === 'technologies' && <Technologies />}
          {selected === 'uiuxdesign' && <UiUxDesignBlog />}
          {selected === 'casestudies' && <CaseStudies />}
          {selected === 'mekanism' && <Mekanisam />}
        </div>
      )}
    </>
  );
}

export default Blog;
