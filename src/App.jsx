import Home from './pages/Home'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadData from './pages/UploadData';
import Result from './pages/Result';
import Login from './pages/Login'; 
import Signup from './pages/Signup';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/upload-data" element={<UploadData />} />
         <Route path="/results" element={<Result />} />
         <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* Add more routes here as needed */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
