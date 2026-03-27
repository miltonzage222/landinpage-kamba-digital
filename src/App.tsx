import Footer from "./components/shared/Footer"
import Header from "./components/shared/Header"
import Hero from "./components/Hero"


const App = () => {

  return (
    <>
      <Header />

      <main className="pt-28 min-h-[calc(100vh-10rem)]">
        {/* conteúdo principal */}
        <Hero />
      </main>

      <Footer />
    </>
  )

}
export default App
