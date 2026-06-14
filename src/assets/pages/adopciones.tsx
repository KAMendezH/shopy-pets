// REACT


// COMPONENTS
import Hero from "../components/Hero";
import Section from "../components/section";
import AdopcionesCards from "../components/adopcionesCards";
// ELEMENTS
import Titulos from "../elements/titulos";
import Separador from "../elements/separador";
import Space from "../components/Space";
// IMG
import imagenAdopciones from '../../img/fondos_hero/hero3.png';
import imgLua from '../../img/imgCuadradas/adopcion_lua.png';
import imgLenny from '../../img/imgCuadradas/adopcion_lenny.png';
import imgPerla from '../../img/imgCuadradas/adopcion_perla.png';
import imgJulian from '../../img/imgCuadradas/adopcion_julian.png';

export default function Adopciones() {
    return (
        <section>

            {/* HERO */}

            <Hero fondo={imagenAdopciones} backgroundPosition="center">
                <div style={{ width: "100%", maxWidth: "700px" }}>
                    <Titulos text="ADOPCIONES" fontFamily='"Roboto"-sans-serif' color="#fff" marginBottom="2rem" textAlign="center" fontSize="clamp(2.6rem, 5vw, 2.8rem)" />
                    <Separador color="#ffa600" />
                    <Titulos text="Echa un vistazo a nuestra sección de adopciones e invita a un animalito sin hogar a ser parte de tu familia y ofrecerle la vida que se merce." color="#fff" fontFamily='"Roboto", sans-serif' textAlign="center" fontWeight="400" fontSize="clamp(1rem, 2vw, 1.2rem)" />
                </div>
            </Hero>


            {/* SEPARADOR DE SECCIÓN */}
            <Space backgroundColor='#cecbcb' firstColor='#385d65' secondColor='#ffa600' />

            {/* SECCIÓN "PERROS" */}
            <Section maxWidth="1400px" justifyContent="center">
                <div style={{ height: "100%", width: "100%", maxWidth: "1000px" }}>
                    {/* TITULO */}
                    <Titulos text="PERROS" color="#ffa600" fontFamily='"Roboto", sans-serif' fontSize="clamp(2rem, 4vw, 2.2rem)" textAlign="center" />
                    {/* CONTENEDOR TARJETAS */}

                    <div style={{ width: "100%", display: "flex", alignItems: "center", padding: "1rem", overflowX: "auto", height: "100%", justifyContent: "space-between", gap: "4rem", scrollBehavior: "smooth" }}>
                        <AdopcionesCards
                            nombre="LUA"
                            foto={imgLua}
                            detalles={["Hembra", "7 - 8 meses", "1.5 Kg", "Café claro", "Raza desconocida"]}
                            historia="Lua fue encontrada junto con otros 3 cachorros (probablemente sus hermanos) y fueron recogidos y traídos a SHOPY-PETS donde les dimos alojamiento y sus respectivos cuidado."
                            consideraciones="Lua es muy juguetona y apegada a sus otros 3 hermanos, por lo que la adopción se hará posible con sus hermanos o al menos uno de ellos para su bienestar emocional." />

                        <AdopcionesCards
                            nombre="LENNY"
                            sexo="masculino"
                            foto={imgLenny}
                            detalles={["Macho", "2 Años", "5.6 Kg", "Café claro", "Raza desconocida"]}
                            historia="Lenny fue dado en adopción por una familia que tenía que salir de viaje, desafortunadamente no volvieron por él."
                            consideraciones="Lenny esta acostumbrado a jugar al aire libre con otros perros. Es necesario que la próxima familia tenga un amigo para Lenny (No negociable)."
                        />
                    </div>
                </div>
            </Section>


            {/* SEPARADOR DE SECCIÓN DE PERICOS */}
            <Space backgroundColor='#cecbcb' firstColor='#385d65' secondColor='#ffa600' />


            <Section maxWidth="1400px" justifyContent="center">
                <div style={{ height: "100%", width: "100%", maxWidth: "1000px" }}>

                    {/* TITULO */}
                    <Titulos text="PERICOS" color="#ffa600" fontFamily='"Roboto", sans-serif' fontSize="clamp(2rem, 4vw, 2.2rem)" textAlign="center" />

                    <div style={{ width: "100%", display: "flex", alignItems: "center", padding: "1rem", overflowX: "auto", height: "100%", justifyContent: "space-between", gap: "4rem", scrollBehavior: "smooth" }}>

                        <AdopcionesCards 
                        nombre="PERLA"
                        foto={imgPerla} 
                        sexo="femenino" 
                        detalles={["Hembra", "6 meses", "Azul con blanco"]} 
                        historia="Perla fue encontrada en la calle por razones desconocidas que le impedían volar. Logramos que Perla volviera 'casi' a la normalidad con sus respectivos cuidados, pero no logro volar de nuevo."
                        consideraciones="Al no volver es necesario contar con una cantidad razonable de troncos o juguetes para pericos, para que Perla pueda moverse a su gusto en su nuevo hogar."
                        />

                        <AdopcionesCards 
                        nombre="JULIÁN"
                        foto={imgJulian} 
                        sexo="masculino" 
                        detalles={["Macho", "10 meses", "Verde"]} 
                        historia="Julián fue encotnrado por una familia cerca de un hotel con una basura atorada en su pata, posteriormente lo entregaron en nuestra sucursal."
                        consideraciones="Aún que intentamos eneñarle a hablar, Julián solo quizo decir ¡RAA! Por lo que si te llamas de esa forma, quiza puedas decir que sabe decir tu nombre :3"
                        />


                    </div>


                </div>
            </Section>



        </section>
    );
}