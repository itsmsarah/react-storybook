
import './App.css'
import Header from './components/header/header'
import logo from './assets/logotheweeknd.png'

function App() {
  
    return(
      <Header  src={logo}
  alt="logo the weeknd"
  links={[
    { label: "Home", href: "" },
    { label: "Sobre", href: "" },
    { label: "Discografia", href: "" },
    { label: "Recordes", href: "" }
  ]}
  buttonText="Seja membro"/>
    )
  
}

export default App
