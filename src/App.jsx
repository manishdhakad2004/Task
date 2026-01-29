import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './LoginPage.jsx';
import PermissionPage from './PermissionPage.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/permissions" element={<PermissionPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;