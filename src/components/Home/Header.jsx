import React from "react";
import "./Header.css";
import "./Home.css";

const Header = () => {
  return (
    <div>
      <header>
        <div className="container" id="home">
          <div className="row">
            <div className="col-md-6">
              <h2>Good food choices are good investments.</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
                et purus a odio finibus bibendum amet leo. </p>
                <button>Oreder now</button>
                <button>Learn more</button>
            </div>
            <div className="col-md-6"></div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
