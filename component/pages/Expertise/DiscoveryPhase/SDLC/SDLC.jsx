import React from 'react';
import './SDLC.scss';

function SDLC() {
  return (
    <div>
      <div className='sdlc-wrapper'>
        <div className='sdlc-text-wrapper'>
          <h1 className='sub_header_font fw-6'>Place of Discovery in SDLC</h1>
          <p className='content_para'>
            To make sure our work is organized and efficient, we use the
            Software Development Life Cycle (SDLC). The discovery phase is the
            most important first step for us. It's where we gather requirements,
            do a lot of research, and decide how the product will look. This
            planning for the future makes sure that the whole development
            process is successful.
          </p>
        </div>
        <>
          <div className='sdlc-cycle-wrapper'>
            <div className='content-A'>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Development Phase</h2>
                <h2 className='sub_part_header fw-6'>Development</h2>
              </div>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Development Phase</h2>
                <h2 className='sub_part_header fw-6'>Testing</h2>
              </div>
            </div>
            <img
              src='/images/sdlccycle.png'
              alt='sdlc'
            />
            <div className='content-A'>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>Product design</h2>
              </div>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>Analysis</h2>
              </div>
            </div>
          </div>
          <div className='bottom-content-sdlc'>
            <div className='content-B'>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>Preparation</h2>
              </div>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>
                  Collecting requirements
                </h2>
              </div>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Post-release Phase</h2>
                <h2 className='sub_part_header fw-6'>Development</h2>
              </div>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Post-release Phase</h2>
                <h2 className='sub_part_header fw-6'>Maintenance</h2>
              </div>
            </div>
          </div>
          {/* tabletview */}
          <div className='sdlc-cycle-wrapper-tablet'>
            <div className='content-A'>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>Product design</h2>
              </div>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>Analysis</h2>
              </div>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>Preparation</h2>
              </div>
              <div className='content-a'>
                <h2
                  className='content_para fw-4'
                  style={{ color: 'blue' }}
                >
                  Discovery phase
                </h2>
                <h2 className='sub_part_header fw-6'>
                  Collecting requirements
                </h2>
              </div>
            </div>
            <img
              src='/images/tablet-sdlc.png'
              alt='sdlc-cycle'
            />
            <div className='content-A'>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Development Phase</h2>
                <h2 className='sub_part_header fw-6'>Development</h2>
              </div>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Development Phase</h2>
                <h2 className='sub_part_header fw-6'>Testing</h2>
              </div>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Post-release Phase</h2>
                <h2 className='sub_part_header fw-6'>Development</h2>
              </div>
              <div className='content-a'>
                <h2 className='content_para fw-4'>Post-release Phase</h2>
                <h2 className='sub_part_header fw-6'>Maintenance</h2>
              </div>
            </div>
          </div>
          {/* mobile */}
          <div className='sdlc-cycle-wrapper-mobile'>
            <div className='content-A'>
              <div className='number-content'>
                <h3
                  className='number content_para'
                  style={{ color: 'blue' }}
                >
                  1
                </h3>
                <div className='content-a'>
                  <h2
                    className='content_para fw-4'
                    style={{ color: 'blue' }}
                  >
                    Discovery phase
                  </h2>
                  <h2 className='sub_part_header fw-6'>Product design</h2>
                </div>
              </div>
              <div className='number-content'>
                <h3
                  className='number content_para'
                  style={{ color: 'blue' }}
                >
                  2
                </h3>
                <div className='content-a'>
                  <h2
                    className='content_para fw-4'
                    style={{ color: 'blue' }}
                  >
                    Discovery phase
                  </h2>
                  <h2 className='sub_part_header fw-6'>Analysis</h2>
                </div>
              </div>
              <div className='number-content'>
                <h3
                  className='number content_para'
                  style={{ color: 'blue' }}
                >
                  3
                </h3>
                <div className='content-a'>
                  <h2
                    className='content_para fw-4'
                    style={{ color: 'blue' }}
                  >
                    Discovery phase
                  </h2>
                  <h2 className='sub_part_header fw-6'>Preparation</h2>
                </div>
              </div>
              <div className='number-content'>
                <h3
                  className='number content_para '
                  style={{ color: 'blue' }}
                >
                  4
                </h3>
                <div className='content-a'>
                  <h2
                    className='content_para fw-4'
                    style={{ color: 'blue' }}
                  >
                    Discovery phase
                  </h2>
                  <h2 className='sub_part_header fw-6'>
                    Collecting requirements
                  </h2>
                </div>
              </div>
            </div>
            <div className='content-A'>
              <div className='number-content'>
                <h3
                  className='number content_para'
                  style={{ color: 'black' }}
                >
                  5
                </h3>
                <div className='content-a'>
                  <h2 className='content_para fw-4'>Development Phase</h2>
                  <h2 className='sub_part_header fw-6'>Development</h2>
                </div>
              </div>
              <div className='number-content'>
                <h3
                  className='number content_para'
                  style={{ color: 'black' }}
                >
                  6
                </h3>
                <div className='content-a'>
                  <h2 className='content_para fw-4'>Development Phase</h2>
                  <h2 className='sub_part_header fw-6'>Testing</h2>
                </div>
              </div>
              <div className='number-content'>
                <h3
                  className='number content_para'
                  style={{ color: 'black' }}
                >
                  7
                </h3>
                <div className='content-a'>
                  <h2 className='content_para fw-4'>Post-release Phase</h2>
                  <h2 className='sub_part_header fw-6'>Development</h2>
                </div>
              </div>
              <div className='number-content'>
                <h3
                  className='number content_para'
                  style={{ color: 'black' }}
                >
                  8
                </h3>
                <div className='content-a'>
                  <h2 className='content_para fw-4'>Post-release Phase</h2>
                  <h2 className='sub_part_header fw-6'>Maintenance</h2>
                </div>
              </div>
            </div>
          </div>
        </>
      </div>
    </div>
  );
}

export default SDLC;
