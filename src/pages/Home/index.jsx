import React from "react";
import Content from "../../components/Content";
import { DashboardContainer, CardsContainer, Card, ChartContainer, ChartWrapper, SectionLabel } from "./style";
import BarChart from '../../components/BarGraph';
import LineChart from '../../components/LineGraph';

export default function Home() {

    const lineGraphLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May']
    const lineGraphSales = [500, 700, 800, 600, 900]
    const lineGraphExpenses = [300, 400, 450, 500, 550]

    return (
        <Content>
            <DashboardContainer>
                <SectionLabel>Visão geral</SectionLabel>
                <CardsContainer>
                    <Card $accent="#7c3aed">
                        <h3>Vendas</h3>
                        <p>R$ 34.516</p>
                    </Card>
                    <Card $accent="#0f9f8a">
                        <h3>Leads</h3>
                        <p>56.992</p>
                    </Card>
                    <Card $accent="#2563eb">
                        <h3>Lucro</h3>
                        <p>R$ 42.567</p>
                    </Card>
                    <Card $accent="#e11d48">
                        <h3>Custos</h3>
                        <p>R$ 34.789</p>
                    </Card>
                </CardsContainer>

                <ChartContainer>
                    <ChartWrapper>
                        <LineChart
                            labels={lineGraphLabels}
                            dataset1={{ label: 'Vendas', data: lineGraphSales, borderColor: '#10B981' }}
                            dataset2={{ label: 'Despesas', data: lineGraphExpenses, borderColor: '#EF4444' }}
                            title="Movimentação"
                        />
                    </ChartWrapper>
                    <ChartWrapper>
                        <BarChart
                            labels={['Jan', 'Fev', 'Mar', 'Abr', 'Maio', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']}
                            values={[400, 300, 500, 700, 200, 600, 800, 900, 1000, 1100, 1200, 1300]}
                            label="Vendas"
                            backgroundColor="#7c3aed"
                            title="Vendas no ano"
                        />
                    </ChartWrapper>
                </ChartContainer>
            </DashboardContainer>
        </Content>
    )
}