import React from 'react'
import { useContext } from 'react'
import { DataContext } from '../utils/DataContext'

function Offers() {

  const {data}=useContext(DataContext);

  console.log("Offers",data)
  return (
    <div>Offers</div>
  )
}

export default Offers