import { useState } from 'react'
import { Button } from "@/components/ui/button"
import './App.css'
import UserListPage from './page/UserListPage'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <UserListPage/>
   </>
  )
}

export default App
