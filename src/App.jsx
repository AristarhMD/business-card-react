const personImg = "../src/img/laura.png";

export default function App() {
  return (
    <>
      <section className="general-info">
        <div className="img-container">
          {/* <img
            src={personImg}
            alt="image of the person"
            className="person-img"
          /> */}
        </div>
        <h1 className="person-name">Laura Smith</h1>
        <p className="person-proffesion">Frontend Developer</p>
        <p className="person-portfolio">laurasmith.website</p>
        <div className="person-contact">
          <button className="btn contact-email">
            <i className="fa-solid fa-envelope"></i>Email
          </button>
          <button className="btn contact-linkedin">
            <i className="fa-brands fa-linkedin"></i>LinkedIn
          </button>
        </div>
      </section>

      <section className="about">
        <h3 className="about-title">About</h3>
        <p className="about-text">
          I am a frontend developer with a particular interest in making things
          simple and automating daily tasks. I try to keep up with security and
          best practices, and am always looking for new things to learn.
        </p>
        <h3 className="interest-title">Interest</h3>
        <p className="interest-text">
          Food expert. Music scholar. Reader. Internet fanatic. Bacon buff.
          Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.
        </p>
      </section>

      <section className="social-media">
        <ul>
          <li>
            <a href="#">
              <i className="fa-brands fa-square-twitter"></i>
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fa-brands fa-square-facebook"></i>
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fa-brands fa-square-instagram"></i>
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fa-brands fa-square-github"></i>
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
