import React from "react";
import TitleBar from "../../ReUsableComponents/TitleBar/TitleBar";
import "./ContactUsPage.scss";

function ContactUsPage() {
  return (
    <div>

      <div className="contactWrapper">
        <div className="contactBox">

          <div className="topBar">
            <TitleBar extraClassName="contactTitleBar" />
          </div>

          <div className="content">

            <div className="left">
              <h1>
                Tell us about <br /> your Project
              </h1>
              <p>
                We'll contact you within a couple of hours
                to schedule a meeting to discuss your goals.
              </p>
            </div>

            <div className="right">

              <div className="row">
                <input placeholder="Your full name*" />
                <input placeholder="Company" />
              </div>

              <div className="row">
                <input placeholder="Your email address*" />
                <input placeholder="Your phone number*" />
              </div>

              <textarea placeholder="About Project" />

              <div className="checkbox">
                <input type="checkbox" />
                <span>Send me an NDA</span>
              </div>

              <div className="bottomRow">
                <p className="policy">
                  I confirm that I've read and consented to the Privacy Policy upon sending this message.
                </p>
                <button className="sendBtn">Send Message</button>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="infoSection">
        <div className="infoContainer">

          <div className="infoLeft">
            <h2>Connect with <br/>our Team</h2>

            <div className="infoBlock">
              <h4>Have a great idea?</h4>
              <p className="link">management@mekanism.cc</p>
              <p>Tell us more about your business idea to get consulted</p>
            </div>
          </div>

          <div className="infoRight">
            <p className="infoText">
              We'll contact you within a couple of hours to schedule a meeting to discuss your goals.
            </p>

            <div className="infoBlock">
              <h4>We are hiring!</h4>
              <p className="link">jobs@mekanism.cc</p>
              <p>We do more for your career. Come and join us.</p>
            </div>
          </div>

        </div>
      </div>

      <div className="officeSection">
        <div className="officeContainer">

          <div className="officeLeft">
            <h2>Our Offices</h2>
            <p>
              We're located in Ahmedabad, and you're more than welcome to visit
              us at your convenience to meet our team in person.
            </p>
          </div>

          <div className="officeRight">
            <p>
              813-814, 8th Floor, B-Block,<br />
              Shilp Corporate Park, Rajpath<br />
              Rangoli Rd, PRL Colony, Thaltej,<br />
              Ahmedabad, Gujarat 380054
            </p>

            <strong>Phone</strong>
            <p>+91 73056 62131</p>
            <p>+91 87545 61554</p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default ContactUsPage;