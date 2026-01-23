import Counter from "./Counter"
import Greet from "./Greet"
import Toggle from "./Toggle"
import StudentManager from "./StudentManager"
import Home from "./Home"
import Props from "./Props"

// react-router-dom

import { BrowserRouter , Routes , Route , Link } from "react-router-dom"
function App() {
  return (
    <BrowserRouter>

      <nav>
        <Link to="/"> Home</Link>
        <Link to="/counter"> Counter</Link>
        <Link to="/greet"> Greet</Link>
        <Link to="/toggle"> Toggle</Link>
        <Link to="/StudentManager"> StudentManager</Link>
        <Link to="/props"> Props</Link>
        
      </nav>

      <Routes>

          <Route path="/" element={<Home/>} />

          <Route path="/counter" element={<Counter/>} />

          <Route path="/greet" element={<Greet/>} />

          <Route path="/StudentManager" element={<StudentManager/>} />

          <Route path="/toggle" element={<Toggle/>} />

          <Route path="/props" element={<Props name="Sambodhi" age={22} />}  />



      </Routes>
       
  
    </BrowserRouter>
  )
}
export default App