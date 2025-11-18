import { createContext, type SetStateAction} from "react";
import type { product } from "../models/produto";
import { initialState } from "./initialState";


 type productContextType = {
    prods: product[],
    setProds: React.Dispatch<SetStateAction<product[]>>
}
const initialContextValue: productContextType = {
    prods: initialState,
    setProds : ()=>{}
}

export const ProductsContext = createContext<productContextType>(initialContextValue)

