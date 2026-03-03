import './InterfaceUtil.css';
import { useState } from "react";

function InterfaceUtil() {
  return(
    <div id="interface-util-container">
    <div id="interface-util"> 
      <nav className='Nav'>
        <ul className='Nav-list'>
          <li>Account </li>
          <li> Notification </li>
        </ul>
      </nav>
    </div>
    <div id="nav-bar">
      <input id="nav-toggle" type="checkbox" />
      <div id="nav-header">
        <p id="nav-title">
          Mon espace
        </p>
        <label htmlFor="nav-toggle">
          <span id="nav-toggle-burger"></span>
        </label>
        <hr />
      </div>
      <div id="nav-content">
        <div className="nav-button"><span>Dashboard</span></div>
        <div className="nav-button"><span>Demande Brevet</span></div>
        <div className="nav-button"><span>Mes brevets</span></div>
        <div className="nav-button"><span>Recours</span></div>
        <div className="nav-button"><span>Documents</span></div>
      
      </div>
      <input id="nav-footer-toggle" type="checkbox" />
       <div id="nav-footer">{/*
        <div id="nav-footer-heading">
          <div id="nav-footer-avatar">
            <img src="https://gravatar.com/avatar/4474ca42d303761c2901fa819c4f2547" alt="avatar" />
          </div>
          <div id="nav-footer-titlebox">
            <p id="nav-footer-title" >
              uahnbu
            </p>
            <span id="nav-footer-subtitle">Admin</span>
          </div>
          <label htmlFor="nav-footer-toggle">
            <i className="fas fa-caret-up"></i>
          </label>
        </div>
        <div id="nav-footer-content">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </div> */}
      </div>
    </div> 

    </div>
  );
}

export default InterfaceUtil;