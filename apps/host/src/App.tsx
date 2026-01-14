import "./App.css";
import { Layout } from "./components/Layout";
import { BrowserRouter } from "react-router";
import { AppRoutes } from "./routes";

const App = () => {
  return (
    <BrowserRouter>
      <Layout>
        <AppRoutes />
      </Layout>
    </BrowserRouter>
  );
};

export default App;
