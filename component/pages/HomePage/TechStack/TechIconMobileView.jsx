import React, { useState, useEffect } from 'react';
import TechIconList from './TechIconList';

import { techStackData } from '../../../../common/TechnologyStack/TechnologyStack';
import './TechIconMobileView.scss';

function TechIconMobileView({ extraClassName }) {
  const [activeSection, setActiveSection] = useState('WebTech');

  useEffect(() => {
    const storedActiveSection = localStorage.getItem('activeSection');
    if (storedActiveSection) {
      setActiveSection(storedActiveSection);
    }
  }, []);

  const handleSectionClick = (section) => {
    setActiveSection(section);
    localStorage.setItem('activeSection', section);
  };

  return (
    <div
      className={`TechStackWrapper${
        extraClassName ? ` ${extraClassName}` : ''
      }`}
    >
      {techStackData.map((item, index) => (
        <div key={index}>
          <div className='TechLeft'>
            <div className='web-mob'>
              <div
                className={`web ${activeSection === 'WebTech' ? 'active' : ''}`}
                onClick={() => handleSectionClick('WebTech')}
              >
                <h3 className='sub_part_header webpage'>{item.headerWeb}</h3>
                <h3 className='sub_part_header webmobile'>
                  {item.headerWebtablet}
                </h3>
              </div>
              <div
                className={`mob ${activeSection === 'MobTech' ? 'active' : ''}`}
                onClick={() => handleSectionClick('MobTech')}
              >
                <h3 className='sub_part_header mobilepage'>{item.MobTech}</h3>
                <h3 className='sub_part_header mobile'>
                  {item.headerWebmobile}
                </h3>
              </div>
            </div>
            {activeSection === 'WebTech' && (
              <div className='TechStackContent-mobileview'>
                <div>
                  <p className='sub_part_header'>{item.BackEnd}</p>
                  <div className='tech-logos-wrapper'>
                    <div className='TechLaung-mobileview'>
                      <div>
                        <TechIconList
                          imgSrc='/images/JS.svg'
                          subTitle='Node JS'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/TS.svg'
                          subTitle='Type Script'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/net.svg'
                          subTitle='.NET'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/python.svg'
                          subTitle='Python'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/java.svg'
                          subTitle='Java'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/ruby.svg'
                          subTitle='Ruby'
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <p className='sub_part_header'>{item.FrontEnd}</p>
                  <div className='tech-logos-wrapper'>
                    <div className='TechLaung-mobileview'>
                      <div>
                        <TechIconList
                          imgSrc='/images/reactThin.svg'
                          subTitle='React'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/Angular.svg'
                          subTitle='Angular'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/vueJs.svg'
                          subTitle='Vue JS'
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          {activeSection === 'MobTech' && (
            <div className='TechRight-mobileview'>
              <div className='Mobtech'>
                <div className='leftMobTech'>
                  <div className='ioSTech'>
                    <p className='sub_part_header'>{item.iOS}</p>
                    <div>
                      <TechIconList
                        imgSrc='/images/ios.svg'
                        subTitle='Swift'
                      />
                    </div>
                  </div>
                  <div className='crossTech'>
                    <p className='sub_part_header'>{item.cross}</p>
                    <div className='crossIcons'>
                      <div>
                        <TechIconList
                          imgSrc='/images/flutterThick.svg'
                          subTitle='Flutter'
                        />
                      </div>
                      <div>
                        <TechIconList
                          imgSrc='/images/reactNative.svg'
                          subTitle='React Native'
                        />
                      </div>
                    </div>
                  </div>
                  <div className='androidTech'>
                    <p className='sub_part_header'>{item.android}</p>
                    <div>
                      <div>
                        <TechIconList
                          imgSrc='/images/kotlin.svg'
                          subTitle='Kotlin'
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default TechIconMobileView;
