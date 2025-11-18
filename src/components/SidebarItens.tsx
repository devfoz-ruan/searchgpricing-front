import { Link } from "react-router"
type SidebarItensProps = {
    children: React.ReactNode
    icon?: React.ReactNode
    to: string
}
export function SidebarItens({children, icon,to}: SidebarItensProps){
    return (
        <>
            <Link to={to}>
                <li className="flex items-center gap-4 cursor-pointer hover:bg-blue-400 p-0.5 rounded-2xl  min-h-6 "> 
                    {icon}
                    {children}
                </li>
            </Link>
        </>
    )
}