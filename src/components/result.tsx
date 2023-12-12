import React from 'react'

type ResultComponentProps = {
  result: string
}

const ResultComponent: React.FC<ResultComponentProps> = ({ result }) => (
  <div className='h-16 bg-gray-200 w-full'>
    <p className='text-4xl m-5'>{result || 0}</p>
  </div>
)

export default ResultComponent
