import Container from "#/components/container";
import Footer from "#/components/footer";
import Gallery from "#/components/gallery";
import Header from "#/components/header";
import Hero from "#/components/hero";
import ProductContainer from "#/components/productContainer";
import SubscribeContainer from "#/components/subscribe";

function Home() {
  return (
    <div className="bg-[#F7F3F0] min-h-dvh">
    <Header/>
    <Hero/>
    <Container/>
    <ProductContainer/>
    <Gallery/>
    <SubscribeContainer/>
    <Footer/>
    </div>
    
  )
}

export default Home