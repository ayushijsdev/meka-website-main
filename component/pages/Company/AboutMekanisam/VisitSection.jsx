import React from "react";
import "./VisitSection.scss";

function VisitSection() {
  return (
    <div className="visitSection">

      <div className="visitContainer">

        <div className="visitLeft">
          <h2>Come to Visit us</h2>
          <p>
            We're located in Ahmedabad, and you're more than welcome to visit us at
            your convenience to meet our team in person.
          </p>
        </div>

        <div className="visitRight">

          <div className="locationBlock">
            <img src="/images/india.png" alt="" />
            <h3>Ahmedabad, India</h3>

            <p>
              813-814, 8th Floor, B-Block,<br />
              Shilp Corporate Park, Rajpath<br />
              Rangoli Rd, PRL Colony, Thaltej,<br />
              Ahmedabad, Gujarat 380054
            </p>
          </div>

          <div className="phoneBlock">
            <h4>Phone</h4>
            <p>+91 73056 62131</p>
            <p>+91 87545 61554</p>
          </div>

        </div>

      </div>

      <div className="socialIcons">
        <img src="/images/linkdin.png" alt="" />
        <img src="/images/instagram.png" alt="" />
      </div>

    </div>
  );
}

export default VisitSection;