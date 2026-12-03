import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import BoshSahifa from "./pages/BoshSahifa";
import Ovqatlanish from "./pages/Ovqatlanish";
import Mehmonxonalar from "./pages/Mehmonxonalar";
import Boglanish from "./pages/Boglanish";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<BoshSahifa />} />
        <Route path="/ovqatlanish" element={<Ovqatlanish />} />
        <Route path="/mehmonxonalar" element={<Mehmonxonalar />} />
        <Route path="/boglanish" element={<Boglanish />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;