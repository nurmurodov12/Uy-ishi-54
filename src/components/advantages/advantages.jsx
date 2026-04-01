import "./advantages.css";
const advantages = "advantages";
console.log(advantages);

export default function Advantages() {
  return (
    <div className="advantages container">
      <div className="advantages-title">
        <h1 className="">Почему стоит выбрать нас</h1>
      </div>

      <div className="advantages-cards">
        <div className="advantages-card">
          <div className="logo-div">
            <i class="fa-solid fa-trophy"></i>
          </div>

          <h3>Заголовок преимущества</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit, sed
            do eiusmod tempor <br /> incididunt ut labore et dolore magna
          </p>
        </div>

        <div className="advantages-card">
          <div className="logo-div">
            <i class="fa-solid fa-oil-can"></i>
          </div>

          <h3>Заголовок преимущества</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit, sed
            do eiusmod tempor <br /> incididunt ut labore et dolore magna
          </p>
        </div>

        <div className="advantages-card">
          <div className="logo-div">
            <i class="fa-regular fa-clock"></i>
          </div>

          <h3>Заголовок преимущества</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit, sed
            do eiusmod tempor <br /> incididunt ut labore et dolore magna
          </p>
        </div>
      </div>
    </div>
  );
}
