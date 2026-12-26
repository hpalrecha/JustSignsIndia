import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { ScrollManager } from "@/components/ScrollManager";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import About from "@/pages/about";
import Manufacturing from "@/pages/manufacturing";
import ProductDevelopment from "@/pages/product-development";
import Capabilities from "@/pages/capabilities";
import OemTollCoating from "@/pages/oem-toll-coating";
import QualityTesting from "@/pages/quality-testing";
import ManufacturingEnquiry from "@/pages/manufacturing-enquiry";
import Distribution from "@/pages/distribution";
import AutomotiveFilms from "@/pages/automotive-films";
import ArchitecturalFilms from "@/pages/architectural-films";
import SignageGraphics from "@/pages/signage-graphics";
import BecomeDealer from "@/pages/become-dealer";
import WarrantyPortal from "@/pages/warranty-portal";
import Products from "@/pages/products";
import Blog from "@/pages/blog";
import BlogPost from "@/pages/blog-post";
import Downloads from "@/pages/downloads";
import WarrantyClaim from "@/pages/warranty-claim";
import Contact from "@/pages/contact";
import Careers from "@/pages/careers";
import CareerRole from "@/pages/careers-role";
import AdminLogin from "@/pages/admin-login";
import AdminDashboard from "@/pages/admin-dashboard";
import ErpLogin from "@/pages/erp-login";
import ErpFinance from "@/pages/erp-finance";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/manufacturing" component={Manufacturing} />
      <Route path="/manufacturing/product-development" component={ProductDevelopment} />
      <Route path="/manufacturing/capabilities" component={Capabilities} />
      <Route path="/manufacturing/oem-private-label-toll-coating" component={OemTollCoating} />
      <Route path="/manufacturing/quality-and-testing" component={QualityTesting} />
      <Route path="/manufacturing/enquiry" component={ManufacturingEnquiry} />
      <Route path="/distribution" component={Distribution} />
      <Route path="/distribution/automotive-films" component={AutomotiveFilms} />
      <Route path="/distribution/architectural-films" component={ArchitecturalFilms} />
      <Route path="/distribution/signage-and-graphics" component={SignageGraphics} />
      <Route path="/distribution/become-a-dealer" component={BecomeDealer} />
      <Route path="/distribution/warranty-and-portal" component={WarrantyPortal} />
      <Route path="/products" component={Products} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/downloads" component={Downloads} />
      <Route path="/warranty-claim" component={WarrantyClaim} />
      <Route path="/contact" component={Contact} />
      <Route path="/careers" component={Careers} />
      <Route path="/careers/:slug" component={CareerRole} />
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/erp/login" component={ErpLogin} />
      <Route path="/erp/finance" component={ErpFinance} />
      <Route path="/erp/finance/:view" component={ErpFinance} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <ScrollManager />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
