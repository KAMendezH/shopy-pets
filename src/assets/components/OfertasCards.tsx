// CSS
import './css/ofertas-cards.css';

import Titulos from "../elements/titulos";

// TIPADO
type OfertasCardsProps = {
    imagen: string,
    producto: string,
    detalles: string[],
    antes?: string,
    ahora: string,
    textButton: string
}

export default function OfertasCards({imagen, producto, detalles, antes = "", ahora, textButton}:OfertasCardsProps){
    return(
        <section className="OfertasCards">
            {/* MITAD SUPERIOR */}
            <div className="OfertasCards__div__imagen">
                <img src={imagen} alt={`Imagen de ${producto}`} className='OfertasCards__imagen'/>
            </div>


            {/* MITAD INFERIOR */}
            <div className='OfertasCards__inferior'>
                <Titulos text={producto} color='#fff' fontFamily='"Roboto", sans-serif' textAlign='center' fontSize='clamp(.9rem, 2vw, 1rem)'/>
                <ul className='OfertasCards__ul'>
                    {
                        detalles.map((d,id) => <li key={id} className='OfertasCards__li'><Titulos fontWeight='300' fontFamily='"Roboto", sans-serif' fontSize='clamp(.8rem, 1vw, .9rem)' text={`- ${d}`} /></li>)
                    }
                </ul>

                {
                    antes ?
                    <div>
                        <span className='CardsInicio__span'>
                            <Titulos text="ANTES:" fontWeight="200" fontSize="clamp(.8rem, 2vw, .7rem)" fontFamily='"Roboto", sans-serif' />
                            <Titulos text={antes} fontSize="clamp(.8rem, 2vw, .7rem)" textDecoration="line-through" fontFamily='"Roboto", sans-serif' />
                        </span>
                        <span className='CardsInicio__span'>
                            <Titulos text="AHORA:" fontWeight="400" fontSize="clamp(.9rem, 1vw, .8rem)" fontFamily='"Roboto", sans-serif' />
                            <Titulos text={ahora} fontSize="clamp(1rem, 2vw, .9rem)" fontFamily='"Roboto", sans-serif' />
                        </span>
                    </div>
                    : <Titulos text={ahora} fontSize="clamp(1.2rem, 3vw, 1.4rem)" fontFamily='"Roboto", sans-serif' textAlign='center'/>
                }

                <div>
                    <a className='OfertasCards__boton' href="#">
                        <Titulos text={textButton} textAlign='center' fontFamily='"Roboto", sans-serif' fontSize='clamp(.9rem, 2vw, 1rem)'/>
                    </a>
                </div>
                

            </div>
        </section>
    );
};