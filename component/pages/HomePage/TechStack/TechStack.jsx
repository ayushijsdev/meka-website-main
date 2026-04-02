import React from 'react';
import './TechStack.scss';
import TechIconList from './TechIconList';

import { techStackData } from '../../../../common/TechnologyStack/TechnologyStack';
import TechIconMobileView from './TechIconMobileView';

const TechStack = () => {
  return (
    <div className='TechStack_Container'>
      <div className='container'>
        <h2 className='sub_header_font fw-6'>Digital Toolkit</h2>
        <p className='content_para'>
          Our project team adopts exclusively modern and scalable technologies
          for developing mobile and web applications, to realize your vision.
        </p>
        <div className='TechStackWrapper'>
          {techStackData.map((item, index) => (
            <div
              key={index}
              style={{ display: 'contents' }}
            >
              <div className='TechLeft'>
                <h3 className='sub_part_header'>{item.headerWeb}</h3>
                <hr />
                <div className='TechStackContent'>
                  <div className='backend-wrapper'>
                    <h4 className='sub_part_header fw-4'>{item.BackEnd}</h4>
                    <div className='TechLaung-row-1'>
                      <TechIconList
                        imgSrc='/images/JS.svg'
                        subTitle='Node JS'
                      />

                      <TechIconList
                        imgSrc='/images/TS.svg'
                        subTitle='Type Script'
                      />
                    </div>
                    <div className='TechLaung-row-1'>
                      <TechIconList
                        imgSrc='/images/net.svg'
                        subTitle='.NET'
                      />

                      <TechIconList
                        imgSrc='/images/python.svg'
                        subTitle='Python'
                      />
                    </div>
                    <div className='TechLaung-row-1'>
                      <TechIconList
                        imgSrc='/images/java.svg'
                        subTitle='Java'
                      />

                      <TechIconList
                        imgSrc='/images/ruby.svg'
                        subTitle='Ruby'
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className='sub_part_header fw-4'>{item.FrontEnd}</h4>
                    <div className='TechLaung-row-1'>
                      <TechIconList
                        imgSrc='/images/reactThin.svg'
                        subTitle='React'
                      />
                      <TechIconList
                        imgSrc='/images/Angular.svg'
                        subTitle='Angular'
                      />
                    </div>
                    <div className='TechLaung-row-1'>
                      <TechIconList
                        imgSrc='/images/vueJs.svg'
                        subTitle='Vue JS'
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className='TechRight'>
                <h3 className='sub_part_header fw-4'>{item.MobTech}</h3>
                <hr />
                <div className='Mobtech'>
                  <div className='leftMobTech'>
                    <div className='ioSTech'>
                      <h4 className='sub_part_header fw-4'>{item.iOS}</h4>
                      <div className='TechLaung-row-1'>
                        <TechIconList
                          imgSrc='/images/ios.svg'
                          subTitle='Swift'
                        />
                      </div>
                    </div>
                    <div className='androidTech'>
                      <h4 className='sub_part_header fw-4'>{item.android}</h4>

                      <div className='TechLaung-row-1'>
                        <TechIconList
                          imgSrc='/images/kotlin.svg'
                          subTitle='Kotlin'
                        />
                      </div>
                    </div>
                  </div>
                  <div className='rightMobTech'>
                    <div className='crossTech'>
                      <h4 className='sub_part_header fw-4'>{item.cross}</h4>
                      <div className='crossIcons'>
                        <div className='TechLaung-row-1'>
                          <TechIconList
                            imgSrc='/images/flutterThick.svg'
                            subTitle='Flutter'
                          />

                          <TechIconList
                            imgSrc='/images/reactNative.svg'
                            subTitle='React Native'
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <TechIconMobileView extraClassName='tableticon' />
      </div>
    </div>
  );
};

export default TechStack;
