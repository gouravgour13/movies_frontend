import './css/App.css';
import Favorites from './pages/Favorites';
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import { FavoritesProvider } from "./context/FavoritesProvider";

function App() {
  return (
    <FavoritesProvider>
      <NavBar/>
      <main className="main-content">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </main>
    </FavoritesProvider>
  )
}

export default App
