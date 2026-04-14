import React, { useState } from 'react';
import './AboutContactUsHeroSec.scss';
import { ImAttachment } from 'react-icons/im';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

function AboutContactUsHeroSec() {
  const [input, setInput] = useState({
    name: '',
    companyname: '',
    email: '',
    mobile: '',
    aboutname: '',
    file: null,
    sendNDA: false,
  });

  const [error, setError] = useState({
    name: '',
    email: '',
    mobile: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked, files } = event.target;

    if (type === 'file') {
      const file = files[0];
      if (!file) return;

      // Allowed types
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/json',
        'image/jpeg',
        'image/jpg',
        'image/png',
        'video/mp4',
        'video/quicktime',
        'video/x-msvideo',
      ];

      // Max size 50MB
      const maxSize = 50 * 1024 * 1024;

      if (!allowedTypes.includes(file.type)) {
        alert(
          'Invalid file type. Allowed: PDF, DOC, XLS, PPT, JSON, Images, Video'
        );
        event.target.value = '';
        return;
      }   

      if (file.size > maxSize) {
        alert('File size should not exceed 50MB.');
        event.target.value = '';
        return;
      }

      setInput({ ...input, [name]: file });
    } else if (type === 'checkbox') {
      setInput({ ...input, [name]: checked });
    } else {
      setInput({ ...input, [name]: value });
    }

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

    if (input.mobile.trim() === '') {
      newErrors.mobile = 'Please enter your phone number';
    } else if (!/^[0]?[789]\d{9}$/.test(input.mobile)) {
      newErrors.mobile = 'Mobile number is invalid';
    }

    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formValidation()) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('name', input.name);
      formData.append('company', input.companyname);
      formData.append('email', input.email);
      formData.append('phone', input.mobile);
      formData.append('message', input.aboutname);
      formData.append('sendNDA', input.sendNDA);

      if (input.file) {
        formData.append('attachment', input.file);
      }

      const response = await fetch(
        process.env.MEKA_CLIENT ||
          'https://meka-website.devstage9.com/api/client-form',
        { method: 'POST', body: formData }
      );

      const result = await response.json();

      if (result.success) {
        setSubmitSuccess(true);

        // Hide success message after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);

        setInput({
          name: '',
          companyname: '',
          email: '',
          mobile: '',
          aboutname: '',
          file: null,
          sendNDA: false,
        });

        const fileInput = document.getElementById('file');
        if (fileInput) fileInput.value = '';

        console.log('Form submitted successfully!');
      } else {
        setError((prev) => ({
          ...prev,
          submit: result.message || 'Something went wrong. Please try again.',
        }));
      }
    } catch (err) {
      console.error('Network error:', err);
      setError((prev) => ({
        ...prev,
        submit: 'Network error. Please try again later.',
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='about-contact-herosec-wrapper'>
      <div className='leftside-about-herosec'>
        <h1 className='header_font fw-6'>Tell us about your Project</h1>
        <p className='content_para fw-4'>
          We'll contact you within a couple of hours to schedule a meeting to
          discuss your goals.
        </p>
      </div>

      <div className='rightside-about-herosec'>
        {submitSuccess && (
          <div
            className='success-message'
            style={{
              padding: '12px',
              marginBottom: '20px',
              backgroundColor: '#d4edda',
              color: '#155724',
              border: '1px solid #c3e6cb',
              borderRadius: '4px',
            }}
          >
            Thank you! Your message has been sent successfully. We'll get back
            to you soon.
          </div>
        )}

        {error.submit && (
          <div
            className='error-message'
            style={{
              padding: '12px',
              marginBottom: '20px',
              backgroundColor: '#f8d7da',
              color: '#721c24',
              border: '1px solid #f5c6cb',
              borderRadius: '4px',
            }}
          >
            {error.submit}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className='candidate-detail-wrapper'>
            <div className='name-company'>
              <div className='form__group field'>
                <input
                  type='text'
                  className='form__field'
                  placeholder='Name'
                  name='name'
                  id='name'
                  value={input.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <label
                  htmlFor='name'
                  className='form__label content_para fw-4'
                >
                  Your full name*
                </label>
                {error.name && <p className='error'>{error.name}</p>}
              </div>

              <div className='form__group field'>
                <input
                  type='text'
                  className='form__field'
                  placeholder='Company Name'
                  name='companyname'
                  id='company'
                  value={input.companyname}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <label
                  htmlFor='company'
                  className='form__label content_para fw-4'
                >
                  Company
                </label>
              </div>
            </div>

            <div className='name-company'>
              <div className='form__group field'>
                <input
                  type='email'
                  className='form__field'
                  placeholder='Email'
                  name='email'
                  id='email'
                  value={input.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <label
                  htmlFor='email'
                  className='form__label content_para fw-4'
                >
                  Your email address*
                </label>
                {error.email && <p className='error'>{error.email}</p>}
              </div>

              <div className='form__group field'>
                <input
                  type='text'
                  className='form__field'
                  placeholder='Mobile'
                  name='mobile'
                  id='phnnum'
                  value={input.mobile}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <label
                  htmlFor='phnnum'
                  className='form__label content_para fw-4'
                >
                  Your phone number*
                </label>
                {error.mobile && <p className='error'>{error.mobile}</p>}
              </div>
            </div>

            <div className='name-company'>
              <div className='about'>
                <div className='form__group field'>
                  <input
                    type='text'
                    className='form__field'
                    placeholder='About your project'
                    name='aboutname'
                    id='about'
                    value={input.aboutname}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  <label
                    htmlFor='about'
                    className='form__label content_para fw-4'
                  >
                    About Project
                  </label>
                </div>

                <label
                  htmlFor='file'
                  className='content_para fw-4 file-label'
                >
                  <ImAttachment />
                </label>
                <input
                  type='file'
                  name='file'
                  id='file'
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>
              {input.file && (
                <div
                  className='attachment-name'
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: '5px',
                  }}
                >
                  <span>{input.file.name}</span>
                  <button
                    type='button'
                    onClick={() => {
                      setInput((prev) => ({ ...prev, file: null }));
                      // Also clear the file input element's value
                      const fileInput = document.getElementById('file');
                      if (fileInput) fileInput.value = '';
                    }}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#ff4d4f',
                      fontWeight: 'bold',
                      fontSize: '16px',
                      lineHeight: '1',
                    }}
                    aria-label='Remove file'
                    title='Remove file'
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            <div className='checkbox'>
              <label className='main'>
                Send me an NDA
                <input
                  type='checkbox'
                  name='sendNDA'
                  checked={input.sendNDA}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  accept='.pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.json,.mp4,.mov,.avi,.xls,.xlsx,.ppt,.pptx'
                />
                <span className='geekmark'></span>
              </label>
            </div>

            <div className='info-sendbtn'>
              <p className='content_para fw-4'>
                I confirm that I've read and consented to the Privacy Policy
                upon sending this message.
              </p>
              <Buttons
                buttonA={true}
                buttonAname={isSubmitting ? 'Sending...' : 'Send Message'}
                disabled={isSubmitting}
                onClick={handleSubmit}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AboutContactUsHeroSec;
