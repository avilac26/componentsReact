import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Anuncio from './Anuncio'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hoy vamos a ver componentes</h1>
      <Anuncio titulo='Coca Cola'
      color="titulitoAzul" 
      linkImagen="https://socialdrinks.pe/wp-content/uploads/2024/11/1778_coca20cola20300ml.png"
      precio={98}
      mensaje='Este es un anuncio'/>
      <Anuncio titulo='Pepsi' 
      color="titulitoVerde" 
      linkImagen="https://media.nidux.net/pull/600/800/13407/5084-product-6006289483cea-051088-1.jpg"
      precio={1400}
      mensaje='Este es un anuncio'/>
      <Anuncio titulo='Fanta' 
      color="titulitoNaranja" 
      linkImagen="https://resources.coca-colaentuhogar.com/media/catalog/product/f/a/fanta-naranja-pnr-1.5l_1.png?quality=100&fit=bounds&height=550&width=550&format=webp"
      precio={350}
      mensaje='Este es un anuncio'/>
    </>
  )
}

export default App
