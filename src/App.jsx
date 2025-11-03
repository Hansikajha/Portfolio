import { Navbar } from "./components/Navbar";
import {Footer}  from "./components/Footer";
import {About} from "./pages/About";
import {Projects} from "./pages/Projects";
import {Home} from "./pages/Home";
import {Contact} from "./pages/Contact";
import {  Route, Routes } from "react-router-dom"

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
    
     
    </Routes>
    <Footer />
    </>
  );
}

export default App;