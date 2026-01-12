import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout/Layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import AboutPage from "@/pages/about";
import ServicesPage from "@/pages/services";
import ServiceDetailPage from "@/pages/service-detail";
import PricingPage from "@/pages/pricing";
import BlogPage from "@/pages/blog";
import BlogDetailPage from "@/pages/blog-detail";
import ContactPage from "@/pages/contact";
import BookPage from "@/pages/book";

function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <Layout>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home}/>
        <Route path="/about" component={AboutPage}/>
        <Route path="/services" component={ServicesPage}/>
        <Route path="/services/:id" component={ServiceDetailPage}/>
        <Route path="/packages" component={PricingPage}/>
        <Route path="/blog" component={BlogPage}/>
        <Route path="/blog/:slug" component={BlogDetailPage}/>
        <Route path="/contact" component={ContactPage}/>
        <Route path="/book" component={BookPage}/>
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;