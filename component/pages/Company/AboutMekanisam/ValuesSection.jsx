import React from "react";
import "./ValuesSection.scss";

function ValuesSection() {
  return (
    <div className="valuesSection">
      <div className="valuesContainer">

        <div className="valuesLeft">
          <p>
            Being on the market since 2017, we have managed to gain the
            trust and respect from our clients. Long-term relationships
            and happy customers have always been our main goals.
          </p>
        </div>

        <div className="valuesRight">
          <h2>Our Values</h2>

          <div className="valueItem">
            <h3>Transparency</h3>
            <p>
              At Mekanism, we believe that honesty with clients, partners,
              and employees is a fundamental step to creating great products.
            </p>
          </div>

          <div className="valueItem">
            <h3>Flexibility</h3>
            <p>
              Our team quickly responds to new requirements and changes
              thanks to the elaborate development process and no bureaucracy.
            </p>
          </div>

          <div className="valueItem">
            <h3>Quality</h3>
            <p>
              We control product quality at all levels due to collecting input
              requirements and defining a realistic scope of work.
            </p>
          </div>

          <div className="valueItem">
            <h3>Professionalism</h3>
            <p>
              Our software engineering teams consist of high-qualified developers
              with strong domain expertise.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ValuesSection;