import './css/App.css'
import Home from './pages/Home.jsx'
// import { Routers, Router } from 'react-router-dom'
import { NavBar } from './components/NavBar.jsx'
import { Favourite } from './pages/Favourite.jsx'

function App() {


  return (
    <>
      <NavBar />
      <main className="main-content">
        <Home />
        <Favourite />
      </main>
    </>
  )
}
/*
        <Routers>
          <Router path="/" element={<Home />} />
          <Router path="/favourites" element={<Favourite />} />
        </Routers>
*/


export default App
