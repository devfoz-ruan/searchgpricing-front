import { useContext } from "react";
import { ProductsContext } from "./ProductsContext";

export function useProductContext(){
    return useContext(ProductsContext)
}