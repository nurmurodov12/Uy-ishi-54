import "./footer.css";

export default function Footer() {
  return (
    <div className="footer container">
      <div className="logo">
        <img src="../image/footer-logo.png" alt="" />
        <p className="footer-logo-p">© 2023 Company name</p>
        <p className="footer-logo-p2">Все права защищены</p>
      </div>

      <div className="footer-info">
        <ul>

          <li>
            <a href="">Услуги</a>
          </li>
          <li>
            <a href="">Преимущества</a>
          </li>
          <li>
            <a href="">Наши работы</a>
          </li>
          <li>
            <a href="">Контакты</a>
          </li>
        </ul>
      </div>

      <div className="footer-licience">
        <div className="liceince-logo">
            <div className="licencie-div">
                <img src="../image/footer-ferraro.png" alt="" />
            </div>

            <p>Наверх</p>
        </div>  

        <p className="footer-p">Политика конфиденциальности</p>
      </div>
    </div>
  );
}
