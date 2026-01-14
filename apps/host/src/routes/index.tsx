import { lazy, Suspense } from "react";
import { loadRemote } from "@module-federation/enhanced/runtime";
import { Routes, Route } from "react-router";
import { useNavigationListener } from "../hooks/useNavigationListener";

const Financeiro = lazy(() => loadRemote("financeiro/App"));

export const AppRoutes = () => {
  useNavigationListener();

  return (
    <Routes>
      <Route path="/" element={<div>Home</div>} />
      <Route
        path="/financeiro"
        element={
          <Suspense fallback={<div>Carregando Financeiro...</div>}>
            <Financeiro />
          </Suspense>
        }
      />
    </Routes>
  );
};
