import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from '../pages/Home.jsx';
import Enderecos from '../pages/Enderecos.jsx';
import Contato from '../pages/Contato.jsx'
import PaginaNaoencontrada from '../pages/PaginaNaoEncontrada.jsx';


function AppRoutes() {

  return (
    <BrowserRouter>
      {/* <Header /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="Enderecos" element={<Enderecos />} />
        <Route path="Contato" element={<Contato />} />
        <Route path="*" element={<PaginaNaoencontrada />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes;
