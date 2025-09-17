import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "./components/style.css"
import './App.css';
import UsersData from "./components/APICalls/UsersData";
import Routing from "./MobileStore/Routing";
import Footer from "./MobileStore/Footer";
import Header from "./MobileStore/Header";
import AddMobile from "./MobileStore/Admin/AddMobile";
import ViewMobile from "./MobileStore/Admin/ViewMobiles";
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import AddLoptop from "./MobileStore/Admin/AddLoptop";
import MainComponent from "./MobileStore/Context/MainComponent";
import { createContext, useState } from "react";
import RefExample from "./RefExample";
import MemoExample from "./MemoExample";
export const loginStatus = createContext()

function App() {
  const [login, setLogin] = useState(false);
  return (
    <div className="App">
      {/* <RefExample /> */}
      <loginStatus.Provider value={[login,setLogin]}>
        <Header />
        <Routing />
        <Footer />
      </loginStatus.Provider>
      {/* <AddLoptop/> */}
      {/* <ViewMobile /> */}
    </div>
  );
}

export default App;
