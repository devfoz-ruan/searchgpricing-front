import './App.css'
import { Routes, Route, BrowserRouter } from 'react-router'
import { HomePage } from './pages/HomePage'
import { ProductPage } from './pages/ProductsPage'
import { ProdutoProvider } from './context/ProductContextProvider'
import { PerfilPage } from './pages/PerfilPage'

function App() {
  return (
        <>
    <ProdutoProvider>
      <BrowserRouter>
        <Routes>

            <Route path = '/' element = {<HomePage/>}/>
            <Route path = '/produtos' element = {<ProductPage />}/>
            <Route path = '/perfil' element = { <PerfilPage/>} />
            {/* <Route path = '*' element={}/> */}
        
        </Routes>
      </BrowserRouter>
    </ProdutoProvider>
    
    </>
  )
}

export default App
