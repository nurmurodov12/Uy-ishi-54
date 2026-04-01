import "./adress.css";

export default function Adress() {
  return (
    <div className="adress container">
      <div className="adress-info">
        <div className="adress-info-title">
          <h1>Контакты</h1>
        </div>

        <div className="adress-street">
          <div className="nash-adress">
            <i class="fa-solid fa-location-dot"></i>

            <div className="nash-adress-info">
              <p className="adress-info-title-p">Наш адрес:</p>
              <p className="adress-info-title-p2">
                Россия, г. Москва, улица Пушкина, дом 1, корпус 2
              </p>
            </div>
          </div>

          <div className="nash-adress">
            <i class="fa-solid fa-phone"></i>

            <div className="nash-adress-info">
              <p className="adress-info-title-p">Номер телефона</p>
              <p className="adress-info-title-p2">+7 (999) 999-09-90</p>
            </div>
          </div>

          <div className="nash-adress">
            <i class="fa-solid fa-at"></i>

            <div className="nash-adress-info">
              <p className="adress-info-title-p">Наш E-mail</p>
              <p className="adress-info-title-p2">example.email@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="our-about">
          <h2>Мы в социальных сетях</h2>

          <div className="call-tg">
            <div className="wh">
              <i class="fa-solid fa-phone"></i>
            </div>

            <div className="tg">
              <i class="fa-brands fa-telegram"></i>
            </div>
          </div>
        </div>
      </div>
      <div className="adress-register">
        <div className="adress-register-div">
          <h2>Оставьте заявку</h2>
          <p className="register-div-p">Заполните форму и мы Вам перезвоним!</p>

          <form className="adress-form">
            <input type="text" placeholder="Ваше имя"/>
            <select >
              <option value="">Выберите интересующую услугу</option>
              <option value="">Lorem ipsum dolor sit.</option>
              <option value="">Lorem ipsum dolor sit amet.</option>
              <option value="">Lorem, ipsum dolor.</option>
            </select>

            <input type="number" placeholder="+7(999) 999-99-99" />
            <button>ОТПРАВИТЬ</button>
          </form>

          <p className="register-last-p">Оставляя заявку, вы даете согласие на обработку персональных данных</p>
        </div>
      </div>

      
    </div>
    
  );
}
