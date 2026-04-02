import React, { useState } from 'react';
import './FqaPageleftcontent.scss';
import { FaMinus, FaPlus } from 'react-icons/fa';

function FqaPageleftcontent({ FQApageContents }) {
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const toggleQuestion = (id) => {
    setExpandedQuestion(expandedQuestion === id ? null : id);
  };

  return (
    <div className='fqapageleftcontent-wrapper'>
      {FQApageContents.map((cont) => (
        <div key={cont.id}>
          <h1 className='sub_header_font fw-6'>{cont.heading}</h1>
          <div className='questions-container-box'>
            <div className='Questions'>
              <h3 className='sub_part_header fw-6'>{cont.title}</h3>
              {cont.FQApageContent.map((item) => (
                <div key={item.id}>
                  <div
                    className={`question ${
                      expandedQuestion === item.id ? 'active' : ''
                    }`}
                    onClick={() => toggleQuestion(item.id)}
                  >
                    {expandedQuestion === item.id ? (
                      <FaMinus className='i' />
                    ) : (
                      <FaPlus className='i' />
                    )}
                    <p className='content_para fw-4'>{item.questions}</p>
                  </div>
                  {expandedQuestion === item.id && (
                    <>
                      {item.fqaAns && (
                        <div className='fqa-ans'>
                          <p className='content_para fw-4'>{item.info}</p>
                          <br />
                          <p className='content_para fw-4'>{item.info1}</p>
                          <br />
                          <p className='content_para fw-4'>{item.info2}</p>
                        </div>
                      )}

                      {item.listsitems && (
                        <div className='question-b'>
                          <ul className='content_para fw-4'>
                            {item.title}
                            {item.listsitems.map((listitem, j) => (
                              <li
                                className='content_para fw-4'
                                key={j}
                              >
                                {listitem}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FqaPageleftcontent;
