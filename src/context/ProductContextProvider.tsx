import { useState } from "react"
import { initialState } from "./initialState"
import { ProductsContext } from "./ProductsContext"

type ProdutoProviderProps = {
    children: React.ReactNode
}
export function ProdutoProvider({children}: ProdutoProviderProps){
const [prods, setProds] = useState(initialState)
    return (
        <ProductsContext.Provider value={{prods, setProds}}>
            {children}
        </ProductsContext.Provider>
    )
}