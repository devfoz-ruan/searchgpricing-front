import { useState } from "react";
import {ProductCard} from "../components/ProductCard";
import { GenTemplate } from "../template/template";
import {NewProductModal} from "../pages/NewProductModal";
import type { product } from "../models/produto";
import { useProductContext } from "../context/useProductContext";
;

export function ProductPage(){
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const {prods, setProds} = useProductContext()
  
  const filtered = prods.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );


  const addProduct = (p:product) => {
    setProds([...prods, p]);
  };

  return (
    <GenTemplate>
   <div className="p-10 h-screen bg-gray-50 flex-1">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-darkblue">Produtos</h2>

        <button
          onClick={() => setModalOpen(true)}
          className="bg-yellow-400 text-darkblue font-semibold px-4 py-2 rounded shadow hover:bg-yellow-300"
        >
          + Adicionar Produto
        </button>
      </div>

      {/* Barra de busca */}
      <input
        type="text"
        placeholder="Buscar produto..."
        className="w-full border p-3 rounded mb-6 shadow-sm"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Produtos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product:product, i: number) => (
          <ProductCard key={i} product={product} />
        ))}
      </div>

      {/* Modal */}
      <NewProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addProduct}
      />
    </div>
    </GenTemplate>
 
  );
};

