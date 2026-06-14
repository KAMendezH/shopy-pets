// CSS
import './css/modal.css';

// REACT
import { useEffect } from 'react';

// REACT ROUTER DOM
import { useNavigate, useNavigation, NavLink } from 'react-router';
// COMPONENTES
import Titulos from '../elements/titulos';
import logo from '../../img/icono_shopy_pets.png';

// ICONS
import { IoMdClose } from "react-icons/io";

// ESTADO GLOBAL ZUSTAND
import useModalStore from '../../stores/modal-store';

export default function Modal(){
    const navigation = useNavigation();
    const navigate = useNavigate();
    const { closeModal, modalState } = useModalStore();

    const isVisible = modalState;

    useEffect(() => {
        if(navigation.state !== "idle" && isVisible){
            console.log(isVisible)
            closeModal();
        }
    }, [navigation.state, isVisible, closeModal])



    return(
        <section className={ `Modal ${isVisible ? "Modal--active" : "Modal--close"}` } onClick={closeModal}>
            <nav className={`Modal__content ${isVisible ? "Modal__content--active" : "Modal__content--close"}`} >
                <div className='Modal__icons'>
                    <img src={logo} alt="Logo Shopy-Pets" />
                    <IoMdClose className='Modal__closeModal' onClick={closeModal}/>
                </div>
                <ul className='Modal__ul'>
                    <li className='Modal__li'>
                        <NavLink onClick={() => navigate("/")} to="/" className={({isActive}) =>  isActive ? "Modal__NavLink__Active Modal__NavLink" : "Modal__NavLink"}>
                            <Titulos textAlign='center' text='Inicio' color='#000' fontSize='clamp(1rem, 2vw, 1.2rem)'/>
                        </NavLink>
                    </li>
                    <li className='Modal__li'>
                        <NavLink onClick={() => navigate("/productos")} to="/productos" className={({isActive}) => isActive ? "Modal__NavLink__Active Modal__NavLink" : "Modal__NavLink"}>
                            <Titulos textAlign='center' text='Productos' color='#000' fontSize='clamp(1rem, 2vw, 1.2rem)'/>
                        </NavLink>
                    </li>
                    <li className='Modal__li'>
                        <NavLink onClick={() => navigate("/adopciones")} to="/adopciones" className={({isActive}) => isActive ? "Modal__NavLink__Active Modal__NavLink" : "Modal__NavLink"}>
                            <Titulos textAlign='center' text='Adopciones' color='#000' fontSize='clamp(1rem, 2vw, 1.2rem)'/>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </section>
    );
}




