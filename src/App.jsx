import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PetList from "./pages/PetList";
import PetDetails from "./pages/PetDetails";


export default function App() {
return (
<div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/pets" element={<PetList />} />
<Route path="/pets/:id" element={<PetDetails />} />
</Routes>
<Footer />
</div>
);
}