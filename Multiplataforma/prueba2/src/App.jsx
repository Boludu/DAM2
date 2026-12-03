import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Comp1 from './Componentes/comp1.jsx'
import CompContador from './Componentes/CompContador.jsx'
import CompGameCard from './Componentes/CompGameCard.jsx'

function App() {
  const games = [
    {id: 1, titulo: "Diablo", genero: "RPG", precio: 59.99},
    {id: 2, titulo: "Dredge", genero: "Indie", precio: 29.99},
    {id: 3, titulo: "Pragmata", genero: "Strategy", precio: 39.99},
    {id: 4, titulo: "Dungeon Crawl", genero: "Roguelike", precio: 19.99},
    {id: 5, titulo: "Risk", genero: "Board Game", precio: 24.99},]

  return (
    <>
    <Comp1 nom="Valentino" edad={20}/>

    {games.map((game) => (
      <CompGameCard key={game.id} titulo={game.titulo} genero={game.genero} precio={game.precio}/>
      
    ))}
    
    <CompContador/>
    </>
  )
}

export default App
