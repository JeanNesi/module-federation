"use client";

import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
} from "lucide-react";
import "./App.css";
import { eventBus } from "@next-module-federation/app-events";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    eventBus.on("navigate", ({ to }) => {
      console.log("Navigating to:", to);
    });
  }, []);

  const metrics = [
    {
      title: "Receita Total",
      value: "R$ 245.890,00",
      change: "+12.5%",
      trend: "up" as const,
      icon: <DollarSign className="w-5 h-5" />,
    },
    {
      title: "Despesas",
      value: "R$ 89.420,00",
      change: "-8.2%",
      trend: "down" as const,
      icon: <CreditCard className="w-5 h-5" />,
    },
    {
      title: "Lucro Líquido",
      value: "R$ 156.470,00",
      change: "+18.3%",
      trend: "up" as const,
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      title: "Margem",
      value: "63.6%",
      change: "+4.1%",
      trend: "up" as const,
      icon: <TrendingUp className="w-5 h-5" />,
    },
  ];

  const transactions = [
    {
      id: 1,
      description: "Pagamento Cliente - Projeto Alpha",
      amount: "R$ 25.000,00",
      type: "income" as const,
      date: "10 Jan 2026",
      status: "completed",
    },
    {
      id: 2,
      description: "Folha de Pagamento",
      amount: "R$ 45.230,00",
      type: "expense" as const,
      date: "09 Jan 2026",
      status: "completed",
    },
    {
      id: 3,
      description: "Serviços AWS",
      amount: "R$ 3.450,00",
      type: "expense" as const,
      date: "08 Jan 2026",
      status: "completed",
    },
    {
      id: 4,
      description: "Pagamento Cliente - Consultoria",
      amount: "R$ 18.500,00",
      type: "income" as const,
      date: "07 Jan 2026",
      status: "pending",
    },
    {
      id: 5,
      description: "Licenças Software",
      amount: "R$ 2.890,00",
      type: "expense" as const,
      date: "06 Jan 2026",
      status: "completed",
    },
  ];

  const handleGoToHome = () => {
    eventBus.emit("navigate", { to: "/" });
  };

  return (
    <div className="min-h-full bg-background p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-1">
              Dashboard Financeiro
            </h1>
            <p className="text-muted-foreground">
              Visão geral das suas finanças e transações recentes
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
            <Button size="sm" onClick={handleGoToHome}>
              Ir para Home
            </Button>
          </div>
        </div>
        <div className="mt-4 px-4 py-2 rounded-md bg-chart-1/10 border border-chart-1/20 text-sm text-chart-1 inline-flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-chart-1 animate-pulse" />
          Módulo remoto carregado via Module Federation
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {metrics.map((metric) => (
          <Card key={metric.title} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                {metric.icon}
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  metric.trend === "up" ? "text-chart-1" : "text-destructive"
                }`}
              >
                {metric.trend === "up" ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {metric.change}
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                {metric.title}
              </p>
              <p className="text-2xl font-bold text-foreground">
                {metric.value}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Transactions Table */}
      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-1">
            Transações Recentes
          </h2>
          <p className="text-sm text-muted-foreground">
            Últimas movimentações financeiras
          </p>
        </div>

        <div className="space-y-1">
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border">
            <div className="col-span-5">Descrição</div>
            <div className="col-span-2">Tipo</div>
            <div className="col-span-2">Data</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-right">Valor</div>
          </div>

          {/* Transactions */}
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="grid grid-cols-12 gap-4 px-4 py-4 text-sm hover:bg-muted/50 rounded-md transition-colors"
            >
              <div className="col-span-5 flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-md flex items-center justify-center ${
                    transaction.type === "income"
                      ? "bg-chart-1/10 text-chart-1"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {transaction.type === "income" ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                </div>
                <span className="font-medium text-foreground">
                  {transaction.description}
                </span>
              </div>

              <div className="col-span-2 flex items-center">
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${
                    transaction.type === "income"
                      ? "bg-chart-1/10 text-chart-1"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {transaction.type === "income" ? "Entrada" : "Saída"}
                </span>
              </div>

              <div className="col-span-2 flex items-center text-muted-foreground">
                {transaction.date}
              </div>

              <div className="col-span-2 flex items-center">
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${
                    transaction.status === "completed"
                      ? "bg-chart-1/10 text-chart-1"
                      : "bg-chart-3/10 text-chart-3"
                  }`}
                >
                  {transaction.status === "completed"
                    ? "Concluído"
                    : "Pendente"}
                </span>
              </div>

              <div className="col-span-1 flex items-center justify-end">
                <span
                  className={`font-semibold ${transaction.type === "income" ? "text-chart-1" : "text-destructive"}`}
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {transaction.amount}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center">
          <Button variant="outline">Ver Todas as Transações</Button>
        </div>
      </Card>
    </div>
  );
}

export default App;
