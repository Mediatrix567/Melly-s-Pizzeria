import './App.css';
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";  
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";   
import Login from "./pages/Login"; 
import Signup from "./pages/Signup";  

import { BrowserRouter as Router, Routes, Route ,} from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />  
          <Route path="/login" element={<Login />} />  
          <Route path="/signup" element={<Signup />} />  
          <Route path="/cart" element={<cart />} />  

        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;