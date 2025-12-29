import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="bg-green-400 text-black p-4 rounded-xl">
        Tailwind Successfully Connected
      </h1>

      <div className="flex flex-col items-center p-7 rounded-2xl">
        <div>
          <img
            className="size-48 shadow-xl rounded-md"
            alt=""
            src="https://images.pexels.com/photos/19052074/pexels-photo-19052074.jpeg"
          />
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-2xl font-medium">Class Warfare</span>
          <span className="font-medium text-sky-500">
            The Anti-Patterns
          </span>

          <span className="flex gap-1">
            <span>No. 4</span>
            <span>·</span>
            <span>2025</span>
          </span>
        </div>
      </div>
    </>
  )
}

export default App
