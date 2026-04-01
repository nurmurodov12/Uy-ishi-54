import "./work.css";

export default function Work() {
  return (
    <div className=" work container">
      <div className="work-title">
        <h1>Наши работы</h1>
      </div>

      <div className="work-cards">
        <div className="work-card">
          <div className="img-blur">
            <img src="../image/engine.png" alt="" />
            <div className="blur-div">
              <p>Название работы</p>
            </div>
          </div>

          <p className="work-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna Lorem ipsum
            dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna
          </p>
        </div>

        <div className="work-card">
          <div className="img-blur">
            <img src="../image/engine.png" alt="" />
            <div className="blur-div">
              <p>Название работы</p>
            </div>
          </div>

          <p className="work-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna Lorem ipsum
            dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna
          </p>
        </div>

        <div className="work-card">
          <div className="img-blur">
            <img src="../image/engine.png" alt="" />
            <div className="blur-div">
              <p>Название работы</p>
            </div>
          </div>

          <p className="work-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna Lorem ipsum
            dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna
          </p>
        </div>
      </div>

      <div className="indicators-div">
        <div className="indicator-div">
          <i className="fa-solid fa-arrow-left"></i>
        </div>

        <div className="indicator-div">
          <i className="fa-solid fa-arrow-right"></i>
        </div>
      </div>
    </div>
  );
}
