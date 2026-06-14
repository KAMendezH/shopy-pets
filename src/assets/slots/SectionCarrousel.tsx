// css
import './css/SectionCarrusel.css';
// REACT
import { NavLink } from 'react-router';
// Componentes
// ELEMENTOS
import Titulos from '../elements/titulos';




// TYPE
import type { SectionCarruselProps } from '../../types/types';

export default function SectionCarrusel({ height = "100dvh", backgroundColor = "#fff", titulo, padding = "0px", texto, textoBoton, Component, datos, maxWidth = "700px", minHeight = "100dvh" }: SectionCarruselProps) {
    return (
        <section className="SectionCarrusel" style={{ height, backgroundColor, padding, minHeight }}>

            <div className='SectionCarrousel__div__titulo'>
                <Titulos text={titulo} fontFamily='"Roboto", sans-serif' fontSize='clamp(1.8rem, 5vw, 2rem)' />
                <Titulos text={texto ? texto : ""} color='#ffa600' fontFamily='"Roboto", sans-serif' fontSize='clamp(.8rem, 2vw, 1rem)' fontWeight='400' textAlign='center'/>
            </div>

            <div className='SectionCarrusel__div'>
                <div className='SectionCarrousel__carruselContainer' style={{ maxWidth }}>
                    {
                        datos.map((item, id) => <Component key={id} {...item} />)
                    }
                </div>
            </div>
            <div className='SectionCarrousel__boton'>
            {
                textoBoton &&
                
                    <NavLink className="SectionCarrusel__NavLink" to={"/productos"}>
                        <Titulos text={textoBoton} fontFamily='"Roboto", sans-serif' fontSize='clamp(1.1rem, 5vw, 1.3rem)' textDecoration='none' textAlign='center' />
                    </NavLink>
               
            }
             </div>

        </section>
    );

}