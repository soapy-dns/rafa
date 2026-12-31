// import { useState } from 'react'

import "./App.css"
import Footer from "./components/Footer"
import Header from "./components/Header"
import StandardLayout from "./layouts/StandardLayout"

function App() {
  // const [count, setCount] = useState(0)
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Header />

      <StandardLayout />

      <Footer />
    </div>
  )
}

export default App
