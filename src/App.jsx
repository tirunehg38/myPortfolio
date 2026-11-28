import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

export default function App() {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const isHomeRoute = pathname === "/" || pathname === "/index.html";

  return (
    <MainLayout>
      {isHomeRoute ? <Home /> : <NotFound />}
    </MainLayout>
  );
}
