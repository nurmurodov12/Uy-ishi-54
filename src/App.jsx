import "./App.css";
import Header from "./components/header/header";
import Register from "./components/register/register";
import Services from "./components/services/services";
import Advantages from "./components/advantages/advantages";
import Work from "./components/work/work";
import Model from "./components/model/model";
import Adress from "./components/adress/adress";
import Location from "./components/location/location";
import Footer from "./components/footer/footer";
function App() {
  return (
    <>
      <Header />
      <Register />
      <Services />
      <Advantages />
      <Work />
      <Model/>
      <Adress/>
      <Location />
      <Footer />
    </>
  );
}

export default App;
