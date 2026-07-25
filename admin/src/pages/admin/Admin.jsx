import React from 'react'
import './Admin.css'
import Sidebar from '../../components/sidebar/Sidebar'
import { Route, Routes } from 'react-router-dom'
import AddProduct from '../../components/AddProduct/AddProduct'
import ListProduct from '../../components/ListProduct/ListProduct'


function Admin() {
  return (
    <div className='admin'>
      
       <Sidebar />

       <Routes>
          <Route path='/addproduct' element={<AddProduct/>}></Route>
          <Route path='/listproducts' element={<ListProduct/>}></Route>
       </Routes>

    </div>
  )
}

export default Admin
