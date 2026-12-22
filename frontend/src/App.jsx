import './App.css'
import { Routes } from 'react-router'
import { useQuery } from '@tanstack/react-query'

function App() {


  return (
    <div className='flex justify-center justify-items-center'>
      <div className="aura">
        <div className="card bg-base-100">
          <div className="card-body">
            <p>This card has aura</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
