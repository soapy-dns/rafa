// import { useState } from 'react'

import "./App.css"
import Footer from "./components/Footer"
import Header from "./components/Header"
import HomePage from "./pages/Home"

function App() {
  // const [count, setCount] = useState(0)
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Header />

      <HomePage />

      <Footer />
    </div>
  )
}

export default App
