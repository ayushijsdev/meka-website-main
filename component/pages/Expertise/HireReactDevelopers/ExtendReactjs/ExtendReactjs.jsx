import React from 'react';
import './ExtendReactjs.scss';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function ExtendReactjs({ title, info }) {
  return (
    <div className='extendreactjs-wrapper'>
      <div className='extendrecatjs-content'>
        <div className='extendreact-leftside'>
          <h1 className='sub_header_font fw-6'>{title}</h1>
          <p className='content_para '>{info}</p>
        </div>
        <div className='extendreact-rightside'>
          <div className='needofengineer'>
            <h2 className='sub_part_header fw-6'>
              How many engineers do you need?
            </h2>

            <select
              className='content_para'
              defaultValue={'DEFAULT'}
            >
              <option
                value='DEFAULT'
                disabled='disabled'
              >
                Choose the number*
              </option>
              <option value='1'>01</option>
            </select>
          </div>
          <div className='needofengineer'>
            <h2 className='sub_part_header fw-6'>
              What will be a cooperation term?
            </h2>

            <select
              className='content_para'
              defaultValue={'DEFAULT'}
            >
              <option
                disabled='disabled'
                value='DEFAULT'
              >
                Choose duration*
              </option>
              <option value='1'>01</option>
            </select>
          </div>
          <Buttons
            buttonA={true}
            buttonAname='Next'
          />
        </div>
      </div>
    </div>
  );
}

export default ExtendReactjs;
