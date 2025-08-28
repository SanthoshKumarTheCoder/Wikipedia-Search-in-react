import './App.css'
import Aritecle from './wikipediaPages/Aritecle.jsx';
import Home from './wikipediaPages/Home.jsx'
import { Route, Routes } from 'react-router-dom';

function App() {
 

  return (
    <>
   
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/wiki/:title' element={<Aritecle/>}/>
     </Routes>
    </>
  )
}

export default App
