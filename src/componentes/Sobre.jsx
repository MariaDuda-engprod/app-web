import "./Sobre.css"

export const Sobre =({categoria})=>{
    return(
        <div id={categoria}>
            <div id="resumo">
                <h2>Sobre mim</h2>
                <p>
                    Meu nome é Maria Eduarda e eu estudo desenvolvimento de sistema web desde de semtembo de 2024.Comecei meus estudos  em HTML/CSS e hoje tenho
                    conhecimento de diversas tecnologias.<br/> <br/>
                Lorem ipsum dolor sit amet consectetur,adipisicing elit.Architecto ,eos blandiyiis?Rerum id debitis,cum sapiente
                incidunt accusantim deserrunt reeprehenderit aperiam, possims,doloribus isValidElement.Libero iste commodi nemo in voluptatum?

            </p>
        </div><div id="meus-conhecimentos">
                <h2>Meus conhecimentos</h2>
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>ReactJS</li>
                </ul>
            </div>

</div>

        
    )
}