import React from 'react';
import './FQASection.scss';
import { FaPlus, FaMinus } from 'react-icons/fa';
function FQASection({
  questions,
  info,
  listsitems,
  title,
  info1,
  info2,
  id,
  isOpen,
  setIsOpen,
  isinfo,
  islist,
  listInfo,
}) {
  const toggleContent = () => {
    setIsOpen(isOpen === id ? null : id);
  };

  return (
    <div
      className='addquestions-container'
      onClick={toggleContent}
    >
      {questions.map((question, i) => (
        <div
          className='addquestion-wrapper'
          key={i}
        >
          <div className='icons-questions'>
            {isOpen == id ? (
              <FaMinus className='icon' />
            ) : (
              <FaPlus className='icon' />
            )}
            <div key={i}>
              <p className='content_para fw-4'>{question}</p>
            </div>
          </div>{' '}
          {isOpen == id ? (
            <div className='answers-wrapper'>
              <div className='div'></div>

              <>
                {isinfo && (
                  <div className='questiona-wrapper'>
                    <p className='content_para fw-4'>{info}</p>

                    <p className='content_para fw-4'>{info1}</p>

                    <p className='content_para fw-4'>{info2}</p>
                  </div>
                )}
                {islist && (
                  <div className='questiona-wrapper'>
                    <ul className='content_para fw-4'>
                      {title}
                      {listsitems?.map((listitem, i) => (
                        <li
                          className='content_para fw-4'
                          key={i}
                        >
                          {listitem}
                        </li>
                      ))}
                      <br />
                      <p className='content_para fw-4'>{listInfo}</p>
                    </ul>
                  </div>
                )}
              </>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default FQASection;
