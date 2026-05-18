import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Context
import { AuthContext } from './context/AuthContext';
import { useContext } from 'react';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages (We will create these next)
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import AIRecommendations from './pages/AIRecommendations';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <div className="flex h-screen bg-dark-900 overflow-hidden">
        {user && <Sidebar />}
        <div className="flex flex-col flex-1 w-full">
          {user && <Navbar />}
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-dark-900 p-6">
            <Routes>
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
              <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
              
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/employees" element={<EmployeeList />} />
                <Route path="/recommendations" element={<AIRecommendations />} />
              </Route>
            </Routes>
          </main>
        </div>
      </div>
      <ToastContainer position="bottom-right" theme="dark" />
    </Router>
  );
}

export default App;
