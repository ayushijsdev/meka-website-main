import React from "react";
import "./WorkspaceSection.scss";

function WorkspaceSection() {
  return (
    <div className="workspaceSection">
      <div className="workspaceContainer">

        <h2>Vibrant Workspace</h2>

        <p className="workspaceSubtitle">
          At Mekanism Technologies, we celebrate everything – from Diwali, Holi,
          and Christmas to sports events and team games.
        </p>

        <div className="workspaceGrid">
          <img src="/images/AboutUs/01.png" alt="" />
          <img src="/images/AboutUs/02.png" alt="" />
          <img src="/images/AboutUs/03.png" alt="" />
          <img src="/images/AboutUs/04.png" alt="" />
          <img src="/images/AboutUs/05.png" alt="" />
          <img src="/images/AboutUs/06.png" alt="" />
        </div>

      </div>
    </div>
  );
}

export default WorkspaceSection;