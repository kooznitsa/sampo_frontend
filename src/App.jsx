import { Routes, Route } from 'react-router-dom';
import './styles/App.css';
import DishPage from './pages/DishPage';
import Navbar from './components/Navbar';
import RestaurantPage from './pages/RestaurantPage';

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<RestaurantPage />} />
        <Route path="/dishes" element={<DishPage />} />
      </Routes>
    </div>
  );
}

export default App;
