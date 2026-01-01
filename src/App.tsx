import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FormProvider } from './context/FormContext'
import MultiStepForm from './components/MultiStepForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <FormProvider>
        <MultiStepForm/>
    </FormProvider>
  )
}

export default App
