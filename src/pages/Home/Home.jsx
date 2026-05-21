import Toolbar from "../../components/Toolbar/Toolbar";
import MainCards from "./components/MainCards";
import Footer from "../../components/Footer/Footer";

function Home({data, shuffledCards}) {
  return (
    <>
      <Toolbar />
      <section className="content">
        <MainCards data = {data} shuffledCards = {shuffledCards}/>
      </section>
      <Footer />
    </>
  );
}
export default Home;
