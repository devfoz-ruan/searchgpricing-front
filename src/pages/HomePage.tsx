import { GenTemplate } from "../template/template"
import { Card } from "../components/Cards"
import { PlaceholderChart } from "../components/PlaceholderCharts"
export function HomePage(){
    return(
        <>
        <GenTemplate>
        <main className="flex-1 p-10 w-full">
            <h2 className="text-3xl font-bold text-darkblue ">
              Insights de Produtos
            </h2>
            <p className="text-gray-500 mt-1 mb-8">Uma visão geral do desempenho dos seus produtos</p>

        {/* Cards */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              <Card title="Produtos Ativos" value="128" />
              <Card title="Conversão Média" value="12.4%" />
              <Card title="Novos Produtos" value="34" />
            </div>

        {/* Gráficos Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <PlaceholderChart label="Gráfico de Vendas (placeholder)" />
              <PlaceholderChart label="Desempenho por Produto (placeholder)" />
            </div>
      </main>
            </GenTemplate>
        </>
    )
}