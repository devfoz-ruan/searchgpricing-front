import { useState } from "react";
import type {product} from "../models/produto";
type NewProductModalProps = {
  open: boolean;
  onClose: () => void;
  onAdd: (product: product) => void;
}

export function NewProductModal ({
  open,
  onClose,
  onAdd
}: NewProductModalProps) {
  const id = Date.now()
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [price, setPrice] = useState<string>("");

  if (!open) return null;

  const submit = () => {
    const newProduct: product = {
      id,
      name,
      description,
      price: parseFloat(price)
    };

    onAdd(newProduct);

    // reset fields
    setName("");
    setDescription("");
    setPrice("");

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white w-96 p-6 rounded shadow-lg">

        <h2 className="text-xl font-bold text-darkblue mb-4">
          Adicionar Produto
        </h2>

        <input
          type="text"
          placeholder="Nome"
          className="w-full border p-2 rounded mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Descrição"
          className="w-full border p-2 rounded mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Preço"
          className="w-full border p-2 rounded mb-4"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancelar
          </button>

          <button
            onClick={submit}
            className="px-4 py-2 bg-yellow-400 text-darkblue font-semibold rounded hover:bg-yellow-300"
          >
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};

