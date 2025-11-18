import type { product } from "../models/produto";

export const initialState: product[] = [
  {
    id: 101,
    name: "Notebook Ultra",
    price: 1299.99,
    description: "Laptop leve e de alto desempenho com SSD de 1TB.",
    imgz: "img/notebook_ultra.jpg"
  },
  {
    id: 205,
    name: "Smartphone Pro",
    price: 799.50,
    description: "Telefone com câmera de 108MP e bateria de longa duração.",
    imgz: "img/smartphone_pro.png"
  },
  {
    id: 312,
    name: "Fones de Ouvido ANC",
    price: 149.00,
    description: "Fones de ouvido sem fio com cancelamento de ruído ativo.",
    imgz: "img/fones_anc.webp"
  },
  {
    id: 550,
    name: "Monitor Curvo 27\"",
    price: 299.90,
    description: "Monitor QHD com taxa de atualização de 144Hz, ideal para jogos.",
    imgz: "img/monitor_curvo.jpg"
  }

]