import { useState } from 'react'

import './App.css'
import { ContextProvideer } from './context/ContextProvideer'
import Header from './components/Header'
import Content from './components/Content'

function App() {

  return (
    <>
        <ContextProvideer>
          <Header/>
          <Content/>
        </ContextProvideer>
    </>
  )
}

export default App
