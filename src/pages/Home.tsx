import Alunos from "../components/Alunos";
import Formacoes from "../components/Formacoes";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Plataformas from "../components/Plataforma";


export function Home() {
  return (
    <div className=" w-full h-screen items-center justify-center bg-black">
      <Header />
      <Hero />
      <Formacoes />
      <Plataformas />
      <Alunos />
    </div>
  );
}

export default Home;
