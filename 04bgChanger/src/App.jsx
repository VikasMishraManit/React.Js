import { useState } from "react"


function App() {
   const initialColor = "olive"
  const [color, setColor] = useState(initialColor)

  return (
   <div className ="w-full h-screen duration-200"
    style={{backgroundColor : color}}>

  <div className="fixed flex flex-wrap justify-center gap-4 bottom-12 inset-x-0 px-2">
  <button onClick ={ () => setColor("red")}
    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-300"
  >
    Red
  </button>
  <button onClick ={ () => setColor("green")}
    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-300"
  >
    Green
  </button>
  <button onClick ={ () => setColor("blue")}
    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-300"
  >
    Blue
  </button>
  <button onClick ={ () => setColor(initialColor)}
    className="bg-black hover:bg-black-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-300"
  >
    Reset 
  </button>
</div>

   </div>
  )
}

export default App
