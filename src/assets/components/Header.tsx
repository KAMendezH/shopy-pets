// CSS
import './css/Header.css';
// REACT ROUTER
import { NavLink } from 'react-router';

// ESTADO GLOBAL ZUSTAND
import useModalStore from '../../stores/modal-store';
// ICONS
import { FiMenu } from "react-icons/fi";
// IMG
import iconoShopyPets from '../../img/icono_shopy_pets.png';
export default function Header() {
    const {  openModal } = useModalStore();

    return (
        <section className='Header__container'>
            <header className='Header'>
                {/* LOGO */}
                <div className='Header__logo'>
                    <img src={iconoShopyPets}/>
                </div>
                {/* NAVEGACIÓN */}
                <nav className='Header__nav'>
                    <NavLink className={({isActive}) => `Header__nav__link ${isActive ? 'Header__nav__link--active' : ''}`}  to={"/"}>
                        <p className='Header__nav__p'>Inicio</p>
                    </NavLink>
                    <NavLink className={({isActive}) => `Header__nav__link ${isActive ? 'Header__nav__link--active' : ''}` } to={"/productos"}>
                        <p className='Header__nav__p'>Productos</p>
                    </NavLink>
                    <NavLink className={({isActive}) => `Header__nav__link ${isActive ? 'Header__nav__link--active' : ''}` } to={"/adopciones"}>
                        <p className='Header__nav__p'>Adopciones</p>
                    </NavLink>
                </nav>
                <nav className='Header__menuHamburguesa'>
                    <FiMenu className='Header__MenuIcon' onClick={openModal}/>
                </nav>
            </header>
        </section>
    );
};