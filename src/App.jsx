import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Component/Header'
import Home from './Component/Home'
import Men from './Component/Men'
import Women from './Component/Women'
import About from './Component/About'
import Landingpage from './Component/Pages/Landingpage'
import Footer from './Component/Footer'
import Kids from './Component/Kids'
import Shop from './Component/Shop'
import Search from './Component/Search'
import Allproducts from './Component/Admin/Allproducts'
import Menproducts from './Component/Admin/Menproducts'
import Womenproducts from './Component/Admin/Womenproducts'
import Kidsproducts from './Component/Admin/Kidproducts'
import { Counter } from './features/counter/Counter'
import Detail from './Component/Admin/Detail'
import Pages from './Component/Pages'
import Men2 from './Component/Men2'
import Admin from './Component/Admin'
import Dashbord from './Login/Dashbord'
import Crud from './Login/Crud'
import Login from './Login/Login'
import Products from './Login/Products'
import AddProducts from './Login/AddProducts'
import Logout from './Login/LogOut'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header />
        <Search />
        <Routes>
          <Route path='/' element={<Landingpage />} />
          <Route path='/home' element={<Home />} />
          <Route path='/men' element={<Men />} />
          <Route path='/women' element={<Women />} />
          <Route path='/about' element={<About />} />
          <Route path='/kid' element={<Kids />} />
          <Route path='/counter' element={<Counter />} />
          <Route path='/detail' element={<Detail />} />
          <Route path='/page' element={<Pages />} />
          <Route path='/men2' element={<Men2 />} />



          <Route path='/shop' element={<Shop />} >

            <Route index element={<Allproducts />} />
            <Route path='/shop/menpro' element={<Menproducts />} />
            <Route path='/shop/womenpro' element={<Womenproducts />} />
            <Route path='/shop/kidpro' element={<Kidsproducts />} />
          </Route>

          <Route path='/admin' element={<Admin />} >
          <Route path='/admin' element={<Login/>}/>
          </Route>
          
          <Route path='/admin' element={<Admin />} >
          <Route path='/admin/dashbord' element={<Dashbord/>}/>
          <Route path='/admin/crud' element={<Crud/>}/>
          <Route path='/admin/products' element={<Products/>}/>
          <Route path='/admin/addProducts' element={<AddProducts/>}/>
          <Route path='/admin/logout' element={<Logout/>}/>
          </Route>

        </Routes>
        <Footer />
      </BrowserRouter>

    </>
  )
}

export default App
