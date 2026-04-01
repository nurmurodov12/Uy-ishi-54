import "./model.css";

export default function Model() {
  return (
    <div className="model container">
      <div className="model-title">
        <h1>Список моделей</h1>
      </div>

      <div className="model-cards">
        <div className="model-card">
          <img src="./image/model-car-1.png" alt="" />

          <div className="name-price">
            <p className="name-price-first">GTC4LUSSO</p>
            <p className="name-price-last">2016-2020</p>
          </div>
        </div>

        <div className="model-card">
          <img src="./image/model-car-2.png" alt="" />

          <div className="name-price">
            <p className="name-price-first">PUROSANGUE</p>
            <p className="name-price-last">2022</p>
          </div>
        </div>

        <div className="model-card">
          <img src="./image/model-car-3.png" alt="" />

          <div className="name-price">
            <p className="name-price-first">F8</p>
            <p className="name-price-last">2019</p>
          </div>
        </div>

        <div className="model-card">
          <img src="./image/model-car-4.png" alt="" />

          <div className="name-price">
            <p className="name-price-first">812</p>
            <p className="name-price-last">2017</p>
          </div>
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
