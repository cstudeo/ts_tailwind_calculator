import React, { useState } from 'react'
import ResultComponent from './components/result'
import KeyPadComponent from './components/keyPad'
import { handleDefault, calculate } from './utils/calulatorUtils';

const App: React.FC = () => {
  const [result, setResult] = useState<string>('')

  const onClick = (button: string) => {
    switch(button) {
      case '=': 
        setResult(calculate(result));
        break
      case 'C': 
        setResult('')
        break
      case 'CE': 
        setResult(prevResult => prevResult.slice(0, -1))
        break
      default: 
        setResult(prevResult => handleDefault(prevResult, button));
    }
  }

  return (
    <div className='w-1/3 mx-auto'>
      <h1 className='text-4xl text-center'>Simple Calculator</h1>
      <ResultComponent result={result} />
      <KeyPadComponent onClick={onClick} />
    </div>
  )
}

export default App
