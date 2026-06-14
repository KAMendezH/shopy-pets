// REACT
import { useState } from 'react';

// CSS
import Titulos from '../elements/titulos';
import './css/formulario.css';
// IMG
import gatoFormulario from '../../img/imgCuadradas/back_gato.png';
import Input from '../elements/input';

export default function Formulario() {
    const [nombre, setNombre] = useState<string>("");
    const [telefono, setTelefono] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [concepto, setConcepto] = useState<string>("");

    const message = `${nombre}, ${telefono}, ${email}, ${concepto}`

    return (
        <section className='Form__contenedor'>

                {/* IMG */}
            <img className='Form__img' src={gatoFormulario} alt='Gato animado'/>
            <form className='Form'>

                {/* TITULO */}
                <Titulos text='Contacto' fontFamily='"Roboto", sans-serif' textAlign='center' marginBottom='1.5rem' />


                {/* INPUTS */}
                <Titulos text='Nombre *' fontFamily='"Roboto", sans-serif' fontSize='clamp(.8rem, 2vw, 1rem)' textAlign='start' fontWeight='300'/>
                <Input color='#fff' backgroundColor='#1b3034' name="nombre" setState={setNombre} borderRadius='5px' />

                <Titulos text='Telefono *' fontFamily='"Roboto", sans-serif' fontSize='clamp(.8rem, 2vw, 1rem)' textAlign='start' fontWeight='300'/>
                <Input color='#fff' backgroundColor='#1b3034' name="nombre" setState={setTelefono} borderRadius='5px' />

                <Titulos text='Email *' fontFamily='"Roboto", sans-serif' fontSize='clamp(.8rem, 2vw, 1rem)' textAlign='start' fontWeight='300'/>
                <Input color='#fff' backgroundColor='#1b3034' name="nombre" setState={setEmail} borderRadius='5px' />

                <Titulos text='Nombre *' fontFamily='"Roboto", sans-serif' fontSize='clamp(.8rem, 2vw, 1rem)' textAlign='start' fontWeight='300'/>
                <Input color='#fff' backgroundColor='#1b3034' name="nombre" setState={setConcepto} borderRadius='5px' textArea={true} height='4rem'/>

                <div className="Form__enlace__content">
                    <a href="#" className='Form__a'><p style={{color: "#fff", textAlign: "center", fontFamily: '"Roboto", sans-serif', fontSize: "clamp(1rem, 2vw, .8rem)"}}>Enviar por WhatsApp</p></a>
                </div>
                <p style={{display: "none"}}>{message}</p>
            </form>

        </section>

    );
}