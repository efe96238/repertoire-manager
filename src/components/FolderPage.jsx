import React from 'react'
import { useParams } from 'react-router-dom'

const FolderPage = () => {
  const { foldername } = useParams();

  return (
    <div>
      <h1>This is page {foldername}</h1>
    </div>
  )
}

export default FolderPage
