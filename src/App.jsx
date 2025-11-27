import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col animate-gradient-bg text-gray-900 font-sans">

      <Header />

      <main className="flex-1">
        <Home />
      </main>

      <Footer />

    </div>
  );
}
