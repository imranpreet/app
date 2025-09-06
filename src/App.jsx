import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import './App.css'
import Mainpage from './components/Mainpage.jsx';
import Mealinfo from './components/Mealinfo.jsx';
import SidebarLayout from "./components/SidebarLayout.jsx"; 


console.log(Mealinfo); // This should log the component function or undefined if the import is broken.
import {Route, Routes} from 'react-router-dom';

function App() {
    return (
      //  <Mainpage />
      <Routes>
     
        <Route path="/" element={<Mainpage />} />
        <Route path="/:mealid" element={<Mealinfo />} />
            <Route path="/" element={<SidebarLayout />}/>
      </Routes>
    );
}
export default App;
