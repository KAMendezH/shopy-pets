// CSS
import './css/adopcionesCard.css';
// ICONS
import { BsGenderFemale } from "react-icons/bs";
import { BsGenderMale } from "react-icons/bs";

// ELEMENTS
import Titulos from "../elements/titulos";

type AdopcionesCardsPropsType = {
    sexo?: "masculino" | "femenino",
    nombre: string,
    foto: string,
    detalles: string[],
    historia: string,
    consideraciones: string,

}

export default function AdopcionesCards({ sexo = "femenino", nombre, foto, detalles, historia, consideraciones }: AdopcionesCardsPropsType) {
    return (
        <section className="AdopcionesCard" >
            {/* HEADER */}
            <span className="AdopcionesCard__header">
                {
                    sexo === "femenino"
                        ? <BsGenderFemale className='AdopcionesCard__icon' style={{ color: "#ff00dd" }} />
                        : <BsGenderMale className='AdopcionesCard__icon' style={{ color: "#00eeff" }} />
                }
                <Titulos text={nombre} fontFamily='"Roboto", sans-serif' />
            </span>

            {/* CONTENIDO */}

            <main className='AdopcionesCard__main'>
                {/* FOTO Y DETALLES */}
                <div>
                    <img style={{ height: "120px", width: "120px", border: "solid 3px #1b3034", borderRadius: 10 }} src={foto} alt={`Foto de ${nombre}`} />
                    <ul className='AdopcionesCard__ul'>
                        {
                            detalles.map(d => <li className='AdopcionesCards__li'>{d}</li>)
                        }
                    </ul>
                </div>

                {/* HISTORIA Y CONSIDERACIONES */}
                <div className='AdopcionesCards__segundoContenedor'>
                    <div>
                        <p className='AdopcionesCards__p'>{historia}</p>
                    </div>
                    <div>
                        <p className='AdopcionesCards__p'><span className='AdopcionesCards__span'>A considerar: </span> {consideraciones}</p>
                    </div>

                </div>



            </main>


            {/* BOTÓN */}
            <div className='Adopciones__a__contenedor'>
                <a href="#" className='Adopciones__a'>
                    <Titulos text="SOLICITAR INFORMACIÓN" textAlign="center" color="#fff" fontFamily='"Roboto", sans-serif' fontSize="clamp(.7rem, 2vw, .9rem)" />
                </a>
            </div>
        </section>
    );
};