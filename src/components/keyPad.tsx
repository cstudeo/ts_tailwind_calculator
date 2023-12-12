import React from 'react'

type KeyPadComponentProps = {
  onClick: (name: string) => void
}

const KeyPadComponent: React.FC<KeyPadComponentProps> = ({ onClick }) => {
  const renderButton = (name: string) => (
    <button className='w-1/4 h-16 text-3xl bg-gray-300 border-2 hover:bg-blue-200'
            name={name}
            onClick={() => onClick(name)}
            key={name}
    >
      {name}
    </button>
  )

  const keyPadRows: string[][] = [
    ['(', 'CE', ')', 'C'],
    ['1', '2', '3', '+'],
    ['4', '5', '6', '-'],
    ['7', '8', '9', '*'],
    ['.', '0', '=', '/']
  ]

  return (
    <div className='block bg-gray-300'>
      {keyPadRows.map((row, index) => (
        <div key={index}>
          {row.map((name) => renderButton(name))}
        </div>
      ))}
    </div>
  )
}

export default KeyPadComponent
