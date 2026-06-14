// CSS
import './css/CardsInicio.css';

// COMPONENTES
import Etiqueta from "../elements/Etiqueta";
import Titulos from "../elements/titulos";

type CardsInicioProps = {
    imagen: string,
    producto: string,
    antes: string,
    ahora: string
}


export default function CardsInicio({ imagen, producto, antes, ahora }: CardsInicioProps) {
    return (
        <section className='CardsInicio' style={{backgroundImage: `url(${imagen})`}}>

            <div className='CardsInicio__background' />

            <div className='CardsInicio__content'>
                <Etiqueta texto="NUEVO" />
                <Titulos text={producto} fontSize='clamp(.9rem, 2vw, 1rem)' fontFamily='"Roboto", sans-serif'/>
                <span className='CardsInicio__span'>
                    <Titulos text="ANTES:" fontWeight="200" fontSize="clamp(.8rem, 2vw, .7rem)" fontFamily='"Roboto", sans-serif' />
                    <Titulos text={antes} fontSize="clamp(.8rem, 2vw, .7rem)" textDecoration="line-through" fontFamily='"Roboto", sans-serif' />
                </span>
                <span className='CardsInicio__span'>
                    <Titulos text="AHORA:" fontWeight="300" fontSize="clamp(.9rem, 1vw, .8rem)" fontFamily='"Roboto", sans-serif' />
                    <Titulos text={ahora} fontSize="clamp(1rem, 2vw, .9rem)" fontFamily='"Roboto", sans-serif' />
                </span>
            </div>
                
            
        </section>
    );
}