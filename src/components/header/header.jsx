import './header.css'


function Header(){
    return (
    <div className='header container'>
        <div className="navigation">
          <div className="logo">
            <img src="./image/logo.png" alt="" />
          </div>

          <div className="nav-info">
            <ul className='nav-info-ul'>
                <li className='info-ul-li'>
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

          <div className="nav-call">
            <div className='call-number'>
                <p >+7 (999) 999-09-90</p>
            </div>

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
        
        <div className="header-main">
            <div className="header-main-title">
                <h1 >Превосходство в обслуживании</h1>
                <p>Ваша машина в надежных руках!</p>
            </div>  

            <div className="header-main-bottom">
                <div className="header-main-bottom-left">
                    <button type='button' className='header-main-btn'>ОСТАВИТЬ ЗАЯВКУ</button>

                    <div className="counters ">
                        <div className="italia">
                            <img src="./image/italia.avif" alt="" />
                            <p>Специально <br /> обученные механики</p>
                        </div>

                        <div className="karol-div">
                            <div className="karol">
                                <i class="fa-solid fa-crown"></i>
                            </div>

                            <p>Только премиум качество</p>
                        </div>
                    </div>

                    <div className="bottom-indicator">
                        <img src="./image/btm-indi.png" alt="" />
                        <p>Листайте вниз</p>
                    </div>

                </div>

                <div className="header-main-bottom-right">
                    <h1 className='f812'>F812 SUPER
                        
                    </h1>
                    <img src="./image/main-banner.png" alt="" />
                </div>
            </div>  
        </div>
    </div>
    )
}
export default Header 