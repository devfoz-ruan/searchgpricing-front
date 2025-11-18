import { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { ConfirmModal } from "../pages/ConfirmModal";
import { useProductContext } from "../context/useProductContext";
import type { product } from "../models/produto";

type ProductCardProps = {
  product: product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { setProds } = useProductContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = () => {
    setProds(prevItems => prevItems.filter(item => item.id !== product.id));
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white shadow-md rounded border-l-4 border-yellow-400 p-4 flex flex-col">
      <h3 className="text-lg font-bold text-darkblue">{product.name}</h3>
      <p className="text-gray-600 text-sm">{product.description}</p>

      <div className="mt-auto pt-4">
        <span className="text-sm font-semibold text-darkblue">
          R$ {product.price.toFixed(2)}
        </span>
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="mt-3 text-red-500 hover:text-red-600 transition"
      >
        <FaTrashAlt />
      </button>

      <ConfirmModal
        isOpen={isModalOpen}
        message="Você tem certeza que deseja excluir este produto?"
        onConfirm={handleDelete}
        onCancel={() => setIsModalOpen(false)}
      />
    </div>
  );
}
