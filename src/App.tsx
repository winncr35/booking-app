import { useState } from 'react'
import HomePage from '@/pages/home.tsx';
import { Outlet } from 'react-router'
import Header from '@/components/header.tsx';
function App() {


  return (
    <>
      <Header />
      <Outlet />



    </>
  )
}

export default App
