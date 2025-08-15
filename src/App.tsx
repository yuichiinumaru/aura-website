import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import Solucoes from "./pages/Solucoes";
import Diferencial from "./pages/Diferencial";
import Casos from "./pages/Casos";
import Blog from "./pages/Blog";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";
import SolucoesEmpresas from "./pages/SolucoesEmpresas";
import SolucoesCondominios from "./pages/SolucoesCondominios";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import CasoDetalhe from "./pages/CasoDetalhe";
import BlogDetalhe from "./pages/BlogDetalhe";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/solucoes" element={<Solucoes />} />
            <Route path="/solucoes/empresas" element={<SolucoesEmpresas />} />
            <Route path="/solucoes/condominios" element={<SolucoesCondominios />} />
            <Route path="/diferencial" element={<Diferencial />} />
            <Route path="/casos" element={<Casos />} />
            <Route path="/casos/:slug" element={<CasoDetalhe />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetalhe />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;