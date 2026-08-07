import { Route, Routes, Navigate } from 'react-router-dom';
import SidebarLayout from './components/SidebarLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import AIDiseaseDetection from './pages/AIDiseaseDetection';
import Marketplace from './pages/Marketplace';
import AdminPanel from './pages/AdminPanel';
import ProfilePage from './pages/ProfilePage';
import WeatherPage from './pages/WeatherPage';
import MarketPricesPage from './pages/MarketPricesPage';
import GovernmentSchemesPage from './pages/GovernmentSchemesPage';
import NearbyServicesPage from './pages/NearbyServicesPage';
import CropRecommendPage from './pages/CropRecommendPage';
import FertilizerRecommendPage from './pages/FertilizerRecommendPage';
import AgriNewsPage from './pages/AgriNewsPage';
import FarmerAnalyticsPage from './pages/FarmerAnalyticsPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected AgroAI Portal Pages wrapped in SidebarLayout */}
      <Route
        path="/*"
        element={
          <SidebarLayout>
            <Routes>
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="/weather" element={<ProtectedRoute><WeatherPage /></ProtectedRoute>} />
              <Route path="/market-prices" element={<ProtectedRoute><MarketPricesPage /></ProtectedRoute>} />
              <Route path="/schemes" element={<ProtectedRoute><GovernmentSchemesPage /></ProtectedRoute>} />
              <Route path="/nearby-services" element={<ProtectedRoute><NearbyServicesPage /></ProtectedRoute>} />
              <Route path="/ai-disease-detection" element={<ProtectedRoute><AIDiseaseDetection /></ProtectedRoute>} />
              <Route path="/crop-recommendation" element={<ProtectedRoute><CropRecommendPage /></ProtectedRoute>} />
              <Route path="/fertilizer-recommendation" element={<ProtectedRoute><FertilizerRecommendPage /></ProtectedRoute>} />
              <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
              <Route path="/news" element={<ProtectedRoute><AgriNewsPage /></ProtectedRoute>} />
              <Route path="/analytics" element={<ProtectedRoute><FarmerAnalyticsPage /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </SidebarLayout>
        }
      />
    </Routes>
  );
}

export default App;

