import React, { useState } from 'react';
import './BusinessContactInfo.scss';
import Slider from 'react-slick';
import { ImAttachment } from 'react-icons/im';
import { BusinessContactInfoDetails } from './BusinessContactInfodata';
import Buttons from 'component/ReUsableComponents/Buttons/Buttons';

const BusinessContactInfo = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplaySpeed: 1500,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const [input, setInput] = useState({
    name: '',
    email: '',
    aboutname: '',
    file: null,
    agreeToTerms: false,
  });

  const [error, setError] = useState({
    name: '',
    email: '',
    submit: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked, files } = event.target;

    if (type === 'file') {
      const file = files[0];
      if (!file) {
        setInput((prev) => ({ ...prev, file: null }));
        return;
      }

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

      setInput((prev) => ({ ...prev, file: file }));
    } else if (type === 'checkbox') {
      setInput((prev) => ({ ...prev, [name]: checked }));
    } else {
      setInput((prev) => ({ ...prev, [name]: value }));
    }

    setError((prev) => ({ ...prev, [name]: '', submit: '' }));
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

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formValidation()) {
      console.log('Form has errors, please correct them.');
      return;
    }

    setIsSubmitting(true);
    setError((prev) => ({ ...prev, submit: '' }));

    try {
      const formData = new FormData();
      formData.append('name', input.name);
      formData.append('email', input.email);
      formData.append('message', input.aboutname); // Using aboutname as message

      if (input.file) {
        formData.append('attachment', input.file);
      }

      const response = await fetch(
        'https://dms-dev.devstage9.com/api/client-form',
        {
          method: 'POST',
          body: formData,
        }
      );

      const result = await response.json();

      if (result.success) {
        setSubmitSuccess(true);

        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);

        setInput({
          name: '',
          email: '',
          aboutname: '',
          file: null,
          agreeToTerms: false,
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
    } catch (error) {
      console.error('Network error:', error);
      setError((prev) => ({
        ...prev,
        submit: 'Network error. Please check your connection and try again.',
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {BusinessContactInfoDetails?.map((item, i) => (
        <div
          className='contactDetails'
          key={i}
        >
          <div className='formContainer'>
            <h2 className='sub_header_font'>{item.heading}</h2>

            {/* Success Message */}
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
                Thank you! Your message has been sent successfully. We'll get
                back to you soon.
              </div>
            )}

            {/* Error Message */}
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

            <form
              method='POST'
              onSubmit={handleSubmit}
            >
              <div className='formWrapper'>
                <div className='formInputPart'>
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
                      Full name*
                    </label>
                    {error.name && <p className='error'>{error.name}</p>}
                  </div>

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
                      Email*
                    </label>
                    {error.email && <p className='error'>{error.email}</p>}
                  </div>
                </div>

                <div className='formInputPart'>
                  <div className='about'>
                    <div className='form__group field'>
                      <input
                        type='text'
                        className='form__field'
                        placeholder='Tell us about your requirements'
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
                        Hello team, I am...
                      </label>
                    </div>

                    {/* Hidden File Input */}
                    <input
                      type='file'
                      name='file'
                      id='file'
                      onChange={handleChange}
                      disabled={isSubmitting}
                      accept='.pdf,.doc,.docx,.txt,.jpg,.jpeg,.png'
                      style={{ display: 'none' }}
                    />

                    {/* Label acting as file picker trigger only when no file */}
                    {!input.file ? (
                      <label
                        htmlFor='file'
                        className='file'
                        style={{
                          cursor: 'pointer',
                          marginTop: '10px',
                          display: 'inline-block',
                        }}
                        title='Attach file'
                      >
                        <ImAttachment size={24} />
                      </label>
                    ) : null}

                    {/* Show file name and delete button outside label */}
                    {input.file && (
                      <div
                        className='attachment-name'
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginTop: '10px',
                          color: '#fff',
                        }}
                      >
                        <span>{input.file.name}</span>
                        <button
                          type='button'
                          onClick={() => {
                            setInput((prev) => ({ ...prev, file: null }));
                            const fileInput = document.getElementById('file');
                            if (fileInput) fileInput.value = '';
                          }}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#ff4d4f',
                            fontWeight: 'bold',
                            fontSize: '20px',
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
                </div>
              </div>

              <div className='formInputPart'>
                <div className='checkbox'>
                  <label className='main content_para'>
                    {item.check}
                    <input
                      type='checkbox'
                      name='agreeToTerms'
                      checked={input.agreeToTerms}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      accept='.pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.json,.mp4,.mov,.avi,.xls,.xlsx,.ppt,.pptx'
                    />

                    <span className='geekmark'></span>
                  </label>
                </div>
              </div>

              <div className='sendingDetails'>
                <h4 className='content_para'>{item.msg}</h4>
                <div onClick={handleSubmit}>
                  <Buttons
                    buttonWhiteName={isSubmitting ? 'Sending...' : item.button}
                    whiteButton={true}
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </form>
          </div>

          <div
            className='personReward'
            key={item}
          >
            <Slider {...settings}>
              <div>
                <div className='personDetail'>
                  <div>
                    {/* <img src='/images/person1.png' alt='person1' /> */}
                  </div>
                  <div>
                    <h3 className='content_para fw-6'>
                      {item.details[0].name}
                    </h3>
                    <h3 className='content_para_info fw-4'>
                      {item.details[0].founder}
                    </h3>
                  </div>
                </div>
                <p className='content_para'>{item.details[0].review}</p>
              </div>
              <div>
                <div className='personDetail'>
                  <div>
                    {/* <img src='/images/person1.png' alt='person1' /> */}
                  </div>
                  <div>
                    <h3 className='content_para fw-6'>
                      {item.details[1].name}
                    </h3>
                    <h3 className='content_para_info fw-4'>
                      {item.details[1].founder}
                    </h3>
                  </div>
                </div>
                <p className='content_para'>{item.details[1].review}</p>
              </div>
              <div>
                <div className='personDetail'>
                  <div>
                    {/* <img src='/images/person1.png' alt='person1' /> */}
                  </div>
                  <div>
                    <h3 className='content_para fw-6'>
                      {item.details[2].name}
                    </h3>
                    <h3 className='content_para_info fw-4'>
                      {item.details[2].founder}
                    </h3>
                  </div>
                </div>
                <p className='content_para'>{item.details[2].review}</p>
              </div>
            </Slider>
          </div>
        </div>
      ))}
    </>
  );
};

export default BusinessContactInfo;
