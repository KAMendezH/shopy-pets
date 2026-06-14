// CSS
import './css/Hero.css';
// REACT
import type { ReactNode } from 'react';
// COMPONENTS
import Header from './Header';



type HeroType = {
    fondo: string,
    children: ReactNode,
    backgroundPosition?: "bottom" | "top" | "center",
}


export default function Hero({fondo, children, backgroundPosition = "center"}:HeroType){
    return(
        <section className='Hero' style={{backgroundImage: `url(${fondo})`, backgroundPosition}}>
            <div className='Hero__opacidad' />

            <div className='Hero__sectionContent'>
                 <Header/>

                <main className='Hero__main'>
                    {children}
                </main>
            </div>
        </section>
    );
};