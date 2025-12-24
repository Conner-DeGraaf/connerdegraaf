import { BrowserRouter, Routes, Route} from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import Foot from './components/footer.jsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/home.jsx'
import AboutMe from './components/AboutMe.jsx'
import Projects from "./components/Projects.jsx"
import SingIn from './components/sign.jsx'
import ContactPage from './components/ContactPage.jsx'
import { AuthContextProvider } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoutes.jsx'




createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <div className='flex flex-col min-h-screen'>
        <NavBar/>
        
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/signin' element={<SingIn/>}/>
            <Route path="/aboutme" element={<AboutMe/>}/>
            <Route path="/projects" element={<Projects/>}/>
              <Route path="/contactpage" element={<ProtectedRoute><ContactPage/></ProtectedRoute>}/>
           
          </Routes>
        
        <Foot/>
      </div>
    </AuthContextProvider>
    
  </BrowserRouter>,
)
