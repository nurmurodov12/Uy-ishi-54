import "./register.css";

function Register() {
  return (
    <div className="register container">
      <div className="register-div">
        <div className="register-title">
          <p className="register-title-p">
            <span className="register-title-span">
              Чтобы узнать точную стоимость работ,
            </span>
            <br />
            запишитесь на бесплатную консультацию
          </p>

          <form className="register-form">
            <input
              type="text"
              placeholder="Ваше имя"
              className="register-input-name"
            />
            <input
              type="number"
              placeholder="+7(999) 999-99-99"
              className="register-input-number"
            />
            <button type="submit">ЗАПИСАТЬСЯ</button>
          </form>

          <p className="register-p">
            Оставляя заявку, вы даете согласие на обработку персональных данных
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
