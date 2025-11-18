import Sidebar from "../components/Sidebar";
import { Content } from "../components/Content";

type templateType = {
    children: React.ReactNode
}
export function GenTemplate({children}: templateType ){
    return (
        <div className="flex h-screen overflow-hidden w-full">
            <Sidebar/>
            <Content>
                {children}
            </Content>
        </div>
    )   
}