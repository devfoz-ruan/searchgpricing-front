import { useState } from "react";
import { SidebarItens } from "./SidebarItens";
import { FiMenu, FiHome, FiUser, FiSettings, FiPackage } from "react-icons/fi";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
  <div>
     <div className={`
        bg-yellow-300 text-blue-950 h-screen p-5 pt-8 
        duration-300 fixed md:static
        ${open  ? "fixed left-0 top-0 w-64 z-50" : "relative w-16"}
      `}>
        <div className="flex flex-row gap-3 items-center ml-0 pl-0 mb-5">

        <button 
          onClick={() => setOpen(!open)} 
          className="text-2xl"
        >
          <FiMenu size={24}/>
        </button>

        <span
          className={`
            text-xl font-bold overflow-hidden whitespace-nowrap duration-200
            ${!open && "opacity-0"}
          `}
        >
          Menu
        </span>

      </div>

        <ul className="space-y-4">
          <SidebarItens icon={<FiHome size={24}/>} to="/"> <span className={`${!open && "hidden"}`}>Início</span></SidebarItens>
          <SidebarItens icon={<FiUser size={24}/>} to="/perfil"> <span className={`${!open && "hidden"}`}>Perfil</span></SidebarItens>
          <SidebarItens icon={<FiPackage size={24}/>} to="/produtos"> <span className={`${!open && "hidden"}`}>Produtos</span></SidebarItens>
          <SidebarItens icon={<FiSettings size={24}/>} to="/"> <span className={`${!open && "hidden"}`}>Configurações</span></SidebarItens>
        </ul>
    </div>
  </div>
     
  );
}
