import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Team from './components/Team.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { Details, Portfolio, Clients } from './components/Extra.jsx'
import './style.css'

function App() {
    return (
        <>

            <main>
                <Navbar />
                <Hero />
                <About />
                <Services />
                <Details />
                <Portfolio />
                <Clients />
                <Team />
                <Contact />
            </main>
            <Footer />
        </>
    )
}

export default App
