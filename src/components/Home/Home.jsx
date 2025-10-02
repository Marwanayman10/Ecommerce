import React from "react";
import Header from "./Header";
import "./Home.css";
import prideimg from "./../../assets/1.png";
import ingredients from "./../../assets/2.png";
import Data from "../data";
import { Carousel } from "react-bootstrap";
import img from "../../assets/me.jpg";
import img1 from "../../assets/me.jpg";
import bg from "../../assets/b2.jpg";

const Home = () => {
  const blogitem = Data.map((item) => {
    return (
      <div className="col-md-4 col-6">
        <div className="box">
          <img src={item.img} alt="" />
          <h5>{item.title}</h5>
          <span>{item.time}</span>
          <h6>{item.price}</h6>
        </div>
        <button>
          <a href="#">order now</a>
        </button>
      </div>
    );
  });
  return (
    <>
      <Header />
      <section className="numbers">
        <div className="container">
          <div className="row">
            <div className="col-md-3 col-6">
              <h2>1278+</h2>
              <h6>Saving</h6>
            </div>
            <div className="col-md-3 col-6">
              <h2>3463+</h2>
              <h6>Photos</h6>
            </div>
            <div className="col-md-3 col-6">
              <h2>2194+</h2>
              <h6>Rockets</h6>
            </div>
            <div className="col-md-3 col-6">
              <h2>1314+</h2>
              <h6>GLOBES</h6>
            </div>
          </div>
        </div>
      </section>

      <section  className="pride" id="about">
        <div className="container">
          <div className="row">
            <div className="col-md-6 ">
              <img src={prideimg} alt="prideimg" />
            </div>
            <div className="col-md-6 ">
              <h2>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, rem
                voluptatibus.
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                cumque rem non Lorem ipsum dolor sit amet consectetur,
                adipisicing elit. Praesentium, animi?
              </p>
              <button>
                <a href="#">Learn more</a>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="ingredients">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h2>
                we make everything by hand with the best possible ingreients.
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Corporis, quis atque.
              </p>
              <ul>
                <li>Lorem ipsum dolor sit amet consectetur.</li>
                <li>Lorem ipsum dolor sit amet consectetur.</li>
                <li>Lorem ipsum dolor sit amet consectetur.</li>
              </ul>
              <button>
                <a href="#">Learn more</a>
              </button>
            </div>
            <div className="col-md-6">
              <img src={ingredients} alt="imgingredients" />
            </div>
          </div>
        </div>
      </section>
      <section className="paralex">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <h2>
                When a man's stomach is full it makes no <br /> difference
                whether he is rich or poor.
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
                maiores culpa quis sit, harum <br /> veritatis Lorem, ipsum
                dolor sit amet consectetur adipisicing elit. Veniam, hic Lorem .
              </p>
              <a href="#">Watch Our Story</a>
            </div>
          </div>
        </div>
      </section>

      <section className="blogs" id="Explore Food">
        <div className="container">
          <div className="row">
            <div className="col-md-12 col-lg-12">
              <h2>Explore Our Foods</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Accusantium reiciendis incidunt esse! Cumque veritatis beatae
                esse aliquam, laudantium tempore culpa, rem dolor exercitationem
                quam, mollitia sapiente?
              </p>
            </div>
          </div>
          <div className="row">{blogitem}</div>
        </div>
      </section>
      <section className="slider" id="contact">  
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <h2>Programmed by</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <Carousel>
                <Carousel.Item>
                  <img src={img} alt="" />
                  <Carousel.Caption>
                    <h3>marwan ayman</h3>
                    <p>junior front-end developer</p>
                  </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                  <img src={img1} alt="" />
                  <Carousel.Caption>
                    <h3>marwan ayman</h3>
                    <p>junior front-end developer</p>
                  </Carousel.Caption>
                </Carousel.Item>
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      <section className="freq" id="faq">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12">
              <h2>frequently asked questions</h2>
            </div>
            <div className="col-md-6 col-6">
              <h3>~ Is Foodera Bread really baked fresh each day?</h3>
              <p>
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts. Separated
                they live in Bookmarksgrove right at the coast of the Semantics,
                a large language.
              </p>
            </div>
            <div className="col-md-6 col-6">
              <h3>~ Do you bake breads containing animal fats or products?</h3>
              <p>
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts. Separated
                they live in Bookmarksgrove right at the coast of the Semantics,
                a large language.
              </p>
            </div>

            <div className="col-md-6 col-6">
              <h3>~ Can I order your products online?</h3>
              <p>
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts. Separated
                they live in Bookmarksgrove right at the coast of the Semantics,
                a large language.
              </p>
            </div>

            <div className="col-md-6 col-6">
              <h3>~ When are you opening a shop near me?</h3>
              <p>
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts. Separated
                they live in Bookmarksgrove right at the coast of the Semantics,
                a large language.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="space">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h2>Baked fresh daily by bakers with passion.</h2>
            </div>
            <div className="col-md-6">
              <button>Learn more</button>
            </div>
          </div>
        </div>
      </section>
      <section className="log py-5" id="reserve">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-7 col-md-9 col-sm-12">
              <h2 className="mb-3">
                Hurry up! Subscribe our newsletter<br /> and get 30% Off
              </h2>
              <p className="mb-4 text-muted">
                Limited time offer for this month. No credit card required.
              </p>
              <div className="d-flex justify-content-center">
                <input
                  type="email"
                  className="form-control me-2"
                  placeholder="Email Address here"
                  style={{ maxWidth: "300px" }}
                />
                <button className="btn subscribe-btn" type="submit">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

        <footer className="foodera-footer">
      <div className="footer-links">
        <a href="#register">Register</a>
        <a href="#forum">Forum</a>
        <a href="#affiliate">Affiliate</a>
        <a href="#faq">FAQ</a>
      </div>
      <div className="social-icons">
        <a href="https://www.facebook.com/share/14Ljs3Aq8gb/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <i className="fab fa-twitter"></i>
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Youtube">
          <i className="fab fa-youtube"></i>
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
      <p className="copyright-text">
        &copy; 2025. Foodera. All rights reserved.
      </p>
    </footer>
  

    </>
  );
};

export default Home;
