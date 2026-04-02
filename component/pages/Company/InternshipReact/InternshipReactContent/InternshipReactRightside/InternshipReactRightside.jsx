import React, { useState } from 'react';
import './InternshipReactRightside.scss';
import { GrAttachment } from 'react-icons/gr';
import ShareThisVaccancy from './ShareThisVaccancySec/ShareThisVaccancy';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';
function InternReactRightside() {
  const [input, setInput] = useState({
    name: '',
    email: '',
    aboutname: '',
  });
  const [error, setError] = useState({
    name: '',
    email: '',
  });
  const handleChange = (event) => {
    const { name, value } = event.target;
    setInput({ ...input, [name]: value });
    setError({ ...error, [name]: '' });
  };
  const formValidation = () => {
    const newErrors = {};

    if (input.name.trim() === '') {
      newErrors.name = 'Please enter your name';
    }

    if (input.email.trim() === '') {
      newErrors.email = 'Please enter your email address';
    } else if (!/\S+@\S+\.\S+/.test(input.email)) {
      newErrors.email = 'Email address is invalid';
    }

    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (event) => {
    event.preventDefault();

    if (formValidation()) {
      console.log('Form is valid, submitting data:', input);
    } else {
      console.log('Form has errors, please correct them.');
    }
  };
  return (
    <div className='rightside-conetnt-wrapper'>
      <div className='join-company-box-wrapper'>
        <div className='hr-detail'>
          <img src='images/HR.jpg' />
          <div className='name-position'>
            <h3 className='sub_part_header fw-6'>Hanee Gajjar</h3>
            <h4 className='content_para fw-4'>Lead Recruiter</h4>
          </div>
        </div>
        <h1 className='sub_part_header fw-6'>Send us your CV</h1>
        <form onSubmit={handleSubmit}>
          <div className='formInputPart'>
            <div className='form__group field'>
              <input
                type='input'
                className='form__field '
                placeholder='Name'
                name='name'
                id='name'
                value={input.name}
                onChange={handleChange}
              />
              <label
                htmlFor='name'
                className='form__label content_para fw-4'
              >
                Your full name*
              </label>
              {error.name && <h5 className='error fw-4'>{error.name}</h5>}
            </div>
            <div className='form__group field'>
              <input
                type='input'
                className='form__field'
                placeholder='Name'
                name='email'
                id='email'
                value={input.email}
                onChange={handleChange}
              />
              <label
                htmlFor='email'
                className='form__label content_para fw-4'
              >
                Your email address*
              </label>
              {error.email && <h5 className='error fw-4'>{error.email}</h5>}
            </div>
            <div className='file-upload'>
              <label
                htmlFor='file'
                className='content_para_info '
              >
                <GrAttachment className='i' />
                Attach your CV
              </label>
              <input
                type='file'
                id='file'
              />
              <h4 className='content_para_info fw-4'>
                Please upload a file up to 10MB.
              </h4>
            </div>
            <Buttons
              buttonAname='Send Cv'
              buttonA={true}
              buttonAextraclass='btnExtraclassA'
            />
          </div>
        </form>
        <p className='content_para_info fw-4'>
          We will add the contact details above to our base and use them to
          contact you. For more details about how we store your data please see
          our <span className='link'>Privacy policy</span>
        </p>
      </div>
      <ShareThisVaccancy />
    </div>
  );
}

export default InternReactRightside;
