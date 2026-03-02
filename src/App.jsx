
// import fundo from "../src/assets/fundo.jpg"
import github from "../src/assets/github.png"
import likedin from "../src/assets/linkdin.png"
import pessoa from "../src/assets/pessoa.png"




function App() {
 

  return (
  <main>
    <section>
      <p>
        Olá Seja bem-vindo(a) ao meu portifólio
      </p>
      <p>
        Meu nome é <span>Maria</span> e eu sou uma desenvolvedora web
      </p>
      <div id="redes-sociais">
        <a href="#">
          <img src={github} alt="" srcset=""/>
        </a>
        <a href="#">
          <img src={likedin} alt="" srcset=""/>
        </a>
      </div>
      <a href="#sobreMim">
         <button>Conheça mais sobre mim</button>
        </a>

    </section>
      <img id="imagemPessoa" src={pessoa}/>

    <section>

    </section>
  </main>
  )
}

export default App
