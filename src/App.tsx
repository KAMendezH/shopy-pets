// CSS
import './App.css'

// COMPONENTS / ELEMENTS
import Hero from './assets/components/Hero';
import SectionCarrusel from './assets/slots/SectionCarrousel';
import Space from './assets/components/Space';
import Section from './assets/components/section';
import Titulos from './assets/elements/titulos';
import Formulario from './assets/components/formulario';
import CardsInicio from './assets/components/CardsInicio';

// IMG
import imgFondo from './img/fondos_hero/hero1.png';
import Separador from './assets/elements/separador';
import gatoNaranja from './img/imgCuadradas/back_caraGato.png';
import perroGato from './img/imgCuadradas/back_perroGato.png';
import logo from './img/imgCuadradas/shopy_pets_logo.png';
// IMAGENES DE OFERTAS
import comedero from './img/imagenes_verticales/comedero.png';
import pecera from './img/imagenes_verticales/pecera.png';
import rascador from './img/imagenes_verticales/rascador.png';

function App() {


  const ofertasObjeto = [
    {
      imagen: comedero,
      producto: "COMEDERO PARA MASCOTAS",
      antes: "$250",
      ahora: "$199"
    },
    {
      imagen: pecera,
      producto:'PECERA DE VIDRIO GRANDE',
      antes: '$1,800',
      ahora:'$960'
    },
    {
      imagen: rascador,
      producto:'RASCADOR PARA GATOS',
      antes:'$180',
      ahora:'$70'
    }
  ]



  return (
    <section>
      <Hero fondo={imgFondo}>
        <div className='App__content'>
          <img className='App__logo' src={logo} alt="Logo de Shopy Pets" />
          <Separador color='#fff' />
          <Titulos text='DALE A TU MASCOTA LO QUE NECESITA' fontSize='clamp(1.1rem, 2vw, 1.3rem)' fontWeight='500' textAlign='center'/>
        </div>
      </Hero>
      <Space backgroundColor='#385d65' firstColor='#ffa600' />
      <SectionCarrusel 
      padding='1rem'
      titulo='OFERTAS' 
      backgroundColor="#1b3034" 
      texto='¡Corre a ver nuestras ofertas, porque algunas son por tiempo limitado!'
      Component={CardsInicio}
      datos={ofertasObjeto}
      textoBoton='VER OFERTAS DEL CATÁLOGO'
      />
      <Space backgroundColor='#cecbcb' firstColor='#385d65' secondColor='#ffa600' />
      <Section imagen={perroGato} position='right'>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", zIndex: 1 }}>
          <Titulos text='¿Por qué elegir SHOPY-PETS?' color='#000' textAlign='center' fontSize='clamp(1.8rem, 2vw, 2rem)'/>
          <Separador color='#ffa600' />
          <Titulos text='MISIÓN:' color='#000' fontFamily='"Roboto", sans-serif' fontSize='clamp(1.8rem, 3vw, 1.6rem)' textAlign='center' fontWeight='500' />
          <Titulos
            text='En SHOPY-PETS nos preocupamos por el bienestar de tus mascotas ofreciendo la máxima calidad posible en nuestros prodcutos, así como nos preocupamos por los animalitos que no tienen un hogas o eran maltratados, rescatandolos y buscándoles un hogar de calidad que les ofrezca la vida que se merecen.'
            textAlign='center'
            color='#000'
            fontFamily='"Roboto", sans-serif'
            fontWeight='400'
            fontSize='clamp(1rem, 2vw, .8rem)'
          />
          <Separador color='#ffa600' />
          <Titulos text='VISIÓN:' color='#000' fontFamily='"Roboto", sans-serif' fontSize='clamp(1.8rem, 3vw, 1.6rem)' textAlign='center' fontWeight='500' />
          <Titulos
            text='Como objetivo a futuro nos gustaría tener una cadena de sucursales para poder llegar a más mascotas y poder expandir nuestros servicios.'
            textAlign='center'
            color='#000'
            fontFamily='"Roboto", sans-serif'
            fontWeight='400'
            fontSize='clamp(1rem, 2vw, .8rem)'
          />
          <br />
          <Titulos
            text='También nos gustaría contar con un mejor lugar donde vivan los animalitos que se encuentran en adopción.'
            textAlign='center'
            color='#000'
            fontFamily='"Roboto", sans-serif'
            fontWeight='400'
            fontSize='clamp(1rem, 2vw, .8rem)'
          />
        </div>
      </Section>
      <Space backgroundColor='#385d65' firstColor='#ffa600' />
      <Section imagen={gatoNaranja} position='left' backgroundColor='#1b3034'>
        <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
          <Formulario />
        </div>
      </Section>
    </section>
  )
}

export default App
