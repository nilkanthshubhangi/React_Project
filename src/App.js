import logo from './logo.svg';
import './App.css';
import NavbarIPL from './IPL/NavbarIPL';
import { Route, Routes } from 'react-router-dom';
import History from './IPL/History';
import Teams from './IPL/Teams';
import RegisterNow from './IPL/RegisterNow';


function App() {
  return (
    <div>
        <NavbarIPL/>
        <Routes>
          <Route path='/' element={<History/>}></Route>
          <Route path='team' element={<Teams/>}></Route>
          <Route path='register' element={<RegisterNow/>}></Route>
        </Routes>
    </div>
  );
}

export default App;
