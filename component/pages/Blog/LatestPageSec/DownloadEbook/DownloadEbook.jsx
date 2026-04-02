import React from 'react';
import './DownloadEbook.scss';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function DownloadEbook() {
  return (
    <div>
      <div className='download-ebook-wrapper'>
        {/* <div className='clippath-ebook-wrapper'> </div> */}
        <div className='img-btn-wrapper-download-book'>
          <img src='/images/book.png' />
          <div className='ebook-text-btn-wrapper'>
            <p className='content_para fw-4'>
              Get a free eBook disclosing how to hire and manage a remote team.
            </p>
            {/* <button className='content_para fw-4'>Download</button> */}
            <Buttons
              buttonWhiteName='Download'
              whiteButton={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DownloadEbook;
