// CSS 
import './css/separador.css';

import { MdOutlinePets } from "react-icons/md";

type SeparadorPropsType = {
    color: string
}

export default function Separador({ color }: SeparadorPropsType) {
    return (
        <section className="Separador">
            <div className="Separador__div" style={{background: `linear-gradient(to right, #ffffff00 , ${color})`}}/>
            <MdOutlinePets className="Separador__icon" style={{ color }} />
            <div className="Separador__div" style={{background: `linear-gradient(to left, #ffffff00 , ${color})`}}/>
        </section>
    );
}