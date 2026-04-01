import "./services.css";

function Services() {
  return (
    <div className="services container">
      <div className="services-title">
        <h1 className="services-title-h1">Наши услуги</h1>
        <p className="services-title-p">
          Снизу мы предоставили список наших услуг по разделам:
        </p>
      </div>

      <div className="services-cards">
        <div className="services-card">
          <img src="../image/card-1.png" alt="" />
          <p>ТЕХ.ОБСЛУЖИВАНИЕ</p>
        </div>

        <div className="services-card">
          <img src="../image/card-2.png" alt="" />
          <p>ДИАГНОСТИКА</p>
        </div>

        <div className="services-card">
          <img src="../image/card-3.png" alt="" />
          <p>ХОДОВАЯ ЧАСТЬ</p>
        </div>

        <div className="services-card">
          <img src="../image/card-4.png" alt="" />
          <p>ТРАНСМИССИЯ</p>
        </div>

        <div className="services-card">
          <img src="../image/card-5.png" alt="" />
          <p>ДВИГАТЕЛЬ</p>
        </div>

        <div className="services-card">
          <img src="../image/card-6.png" alt="" />
          <p>ВЫХЛОПНАЯ СИСТЕМА</p>
        </div>

        
        <div className="services-card">
          <img src="../image/card-7.png" alt="" />
          <p>РУЛЕВОЕ УПРАВЛЕНИЕ</p>
        </div>

        <div className="services-card">
          <img src="../image/card-8.png" alt="" />
          <p>ТОПЛИВНАЯ СИСТЕМА</p>
        </div>

      </div>
    </div>
  );
}
export default Services;
