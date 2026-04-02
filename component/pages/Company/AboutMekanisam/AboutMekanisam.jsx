import React from "react";
import TitleBar from "component/ReUsableComponents/TitleBar/TitleBar";
import ValuesSection from "./ValuesSection";
import WorkspaceSection from "./WorkspaceSection";
import VisitSection from "./VisitSection";
import "./AboutMekanisam.scss";

function AboutMekanisam() {
  return (
    <>
      <div className="AboutWrapper">
        <div className="AboutBox">

          <div className="topBar">
            <TitleBar extraClassName="AboutTitleBar" />
          </div>

          <div className="aboutContent">
            <h1>About Mekanism</h1>

            <p className="subtitle">
              We help global businesses and startups to transform ideas into
              excellent digital products that drive results.
            </p>

            <div className="statsContainer">
              <div className="statItem">
                <h2>5+</h2>
                <p>years on the market</p>
              </div>

              <div className="statItem">
                <h2>10+</h2>
                <p>tech stacks mastered</p>
              </div>

              <div className="statItem">
                <h2>10k+</h2>
                <p>
                  hours of development <br /> time logged with global clients
                </p>
              </div>

              <div className="statItem">
                <h2>70+</h2>
                <p>global clients served</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <ValuesSection />
      <WorkspaceSection />
      <VisitSection />
    </>
  );
}

export default AboutMekanisam;