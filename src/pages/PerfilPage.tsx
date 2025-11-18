import { Perfil } from "../components/Perfil";
import { GenTemplate } from "../template/template";

export function PerfilPage(){
    return(
        <>
            <GenTemplate>
                <Perfil
                name="João da Silva"
                photoUrl="https://randomuser.me/api/portraits/men/75.jpg"
                cpf="123.456.789-00"
                email="joao.silva@email.com"
                position="Gerente de Produto"
                company="Minha Empresa"/>
            </GenTemplate>
        </>
    )
}