import './css/Etiqueta.css';
// TYPES
import type { EtiquetaProps } from '../../types/types';

export default function Etiqueta({Icono, texto, backgroundColor = "transparent", borderColor = "#ffffff", fontFamily = '"Roboto", sans-serif', justifyContent = "start", textDecoration = "none"}:EtiquetaProps){
    return(
        <div className='Etiqueta__content' style={{justifyContent}}>
            <span className='Etiqueta' style={{backgroundColor, borderColor, fontFamily}}>
                {
                    Icono && <Icono className='Etiqueta__icono'/> 
                }
                <p className='Etiqueta__texto' style={{textDecoration, color: borderColor}}>{texto}</p>
            </span>
        </div>
    );
};