import './App.scss'
import './components/createProduct/style.scss';
import Products from './components/products'
import CreateProduct from './components/createProduct';
import { useState } from 'react';

function App() {
  const [load, setLoad] = useState(false);

  const handleReload = () => {
    setLoad(!load);
  }

  return (
    <>
      <CreateProduct onReload={handleReload}/>
      <Products load={load} />
    </>
  )
}

export default App
