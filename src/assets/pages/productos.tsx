// CSS
import './css/productos.css';
// COMPONENTS
import Hero from '../components/Hero';
import OfertasCards from '../components/OfertasCards';
// ELEMENTS
import Separador from '../elements/separador';
import Titulos from '../elements/titulos';
import Space from '../components/Space';
// IMG
import fondoProductos from '../../img/fondos_hero/hero2.png';
import SectionCarrusel from '../slots/SectionCarrousel';
// imagenes de ofertas
import ofer1 from "../../img/imgCuadradas/oferta_comedero_metalico.png"; 
import ofer2 from "../../img/imgCuadradas/oferta_pecera.png";
import ofer3 from "../../img/imgCuadradas/oferta_pelotaEstambre.png";
import ofer4 from "../../img/imgCuadradas/oferta_rascadorGatos.png";
import ofer5 from "../../img/imgCuadradas/oferta_kit_limpieza.png";
// imagenes de articulos
import art1 from '../../img/imgCuadradas/articulo_caja_transportadora.png';
import art2 from '../../img/imgCuadradas/articulo_columpio.png';
import art3 from '../../img/imgCuadradas/articulo_comedero_rojo.png';
import art4 from '../../img/imgCuadradas/articulo_correa.png';
import art5 from '../../img/imgCuadradas/articulo_croqueta_carnaza.png';
import art6 from '../../img/imgCuadradas/articulo_guante_quitapelo.png';
import art7 from '../../img/imgCuadradas/articulo_juguete_indestructible.png';
import art8 from '../../img/imgCuadradas/articulo_rueda_hamster.png';
// IMAGENES DE RECAUDACIONES
import rec1 from '../../img/imgCuadradas/recaudacion_boligrafos.png';
import rec2 from '../../img/imgCuadradas/recaudacion_bolsa_papel.png';
import rec3 from '../../img/imgCuadradas/recaudacion_cuaderno.png';
import rec4 from '../../img/imgCuadradas/recaudacion_maceta.png';



export default function Productos() {
    const ofertas = [
        {
            imagen: ofer1,
            producto: "COMEDERO PARA MASCOTAS",
            antes: "$350",
            ahora: "$199",
            textButton: "PEDIR",
            detalles: ["Metalico", "Mediano (350 gramos)"]
        },
        {
            imagen: ofer2,
            producto: "PECERA DE VIDRIO CON LUCES LED",
            antes: "$1,800",
            ahora: "$960",
            textButton: "PEDIR",
            detalles: ["Vidrio Templado", "Grande (150 litros)"]
        },
        {
            imagen: ofer3,
            producto: "PELOTA DE ESTAMBRE PARA GATO",
            antes: "$40",
            ahora: "$20",
            textButton: "PEDIR",
            detalles: ["Estambre delgado", "10cm de diametro"]
            
        },
        {
            imagen: ofer4,
            producto: "RASCADOR PARA GATO",
            antes: "$180",
            ahora: "$70",
            textButton: "PEDIR",
            detalles: ["1 metro de altura", "2 Pisos"]
        },
        {
            imagen: ofer5,
            producto: "KIT DE LIMPIEZA PARA PERRO O GATO",
            ahora: "$260",
            textButton: "PEDIR",
            detalles: ["2 Toallas de baño", "1 Shampoo 250ml", "Jabón anti pulgas"]
        }
    ]

    const articulos = [
        {
            imagen: art1,
            producto: "CAJA TRANSPORTADORA",
            ahora: "$699",
            textButton: "PEDIR",
            detalles: ["Grande", "Plastico resistente"]
        },
        {
            imagen: art2,
            producto: "COLUMPIO",
            ahora: "$30",
            textButton: "PEDIR",
            detalles: ["Chico", "Diferentes colores"]
        },
        {
            imagen: art3,
            producto: "COMEDERO",
            ahora: "$20",
            textButton: "PEDIR",
            detalles: ["Mediano (450 gramos)", "Metálico"]
        },
        {
            imagen: art4,
            producto: "CORREA",
            ahora: "$70",
            textButton: "PEDIR",
            detalles: ["Para perros chicos", "1 metro de largo"]
        },
        {
            imagen: art5,
            producto: "CROQUETA CARNAZA",
            ahora: "$260",
            textButton: "PEDIR",
            detalles: ["500 g", "1 kg", "10 kg"]
        },
        {
            imagen: art6,
            producto: "GUANTE QUITA PELO",
            ahora: "$50",
            textButton: "PEDIR",
            detalles: ["Diferentes colores"]
        },
        {
            imagen: art7,
            producto: "JUGUETE INDESTRUCTIBLE",
            ahora: "$100",
            textButton: "PEDIR",
            detalles: ["Diferentes formas y colores"]
        },
        {
            imagen: art8,
            prodcuto: "RUEDA DE HAMSTER",
            ahora: "$120",
            textButton: "PEDIR",
            detalles: ["Diferentes colores", "Material resistente"]
        }
    ]


    const recaudaciones = [
        {
            imagen: rec1,
            producto: "BOLIGRAFOS",
            ahora: "$20",
            textButton: "PEDIR",
            detalles: ["Diferentes colores", "Diferentes puntas"]
        },
        {
            imagen: rec2,
            producto: "BOLSA DE PAPEL (100 PIEZAS)",
            ahora: "$60",
            textButton: "PEDIR",
            detalles: ["Chica", "Mediana", "Grande"] 
        },
        {
            imagen: rec3,
            producto: "CUADERNOS",
            ahora: "$35",
            textButton: "PEDIR",
            detalles: ["Diferentes Colores", "Cuadro chico, mediano y grande"]
        },
        {
            imagen: rec4,
            producto: "MACETAS (No incluye la planta)",
            ahora: "$50",
            textButton: "PEDIR",
            detalles: ["Diferentes tamaños", "Presentación en blanco o negro"]
        }

    ]
    return (
        <section>
            {/* =========== */}
            {/* HERO */}
            {/* =========== */}
            <Hero fondo={fondoProductos} backgroundPosition='top'>
                <div style={{ width: "100%", maxWidth: "700px" }}>
                    <Titulos text="CÁTALOGO" fontFamily='"Roboto"-sans-serif' color="#fff" marginBottom="2rem" textAlign="center" fontSize="clamp(2.6rem, 5vw, 2.8rem)" />
                    <Separador color="#ffa600" />
                    <Titulos text="Navega por nuestros productos y dale a tu mascota lo que necesita. Todos los días hay nuevas ofertas pero por tiempo limitado. ¡No te las pierdas!" color="#fff" fontFamily='"Roboto", sans-serif' textAlign="center" fontWeight="400" fontSize="clamp(1rem, 2vw, 1.2rem)" />
                </div>
            </Hero>


            {/* ============= */}
            {/* SECCIÓN OFERTAS */}
            {/* ============= */}
            <Space backgroundColor='#385d65' firstColor='#ffa600' />  
            <SectionCarrusel titulo='OFERTAS' Component={OfertasCards} datos={ofertas} backgroundColor="#1b3034" padding='1rem'/>

            {/* ================= */}
            {/* SECCIÓN ARTICULOS */}
            {/* ================= */}
            <Space backgroundColor='#385d65' firstColor='#ffa600' />
            <SectionCarrusel titulo='ARTICULOS' Component={OfertasCards} datos={articulos} backgroundColor="#1b3034" padding='1rem' />


            {/* ====================== */}
            {/*     RECAUDACIONES      */}
            {/* ====================== */}
            <Space  backgroundColor='#385d65' firstColor='#ffa600'/>
            <SectionCarrusel padding='1rem' titulo='RECAUDACIONES' texto='Las recaudaciones son productos personalizados de SHOPY - PETS los cuales el 100% de la ganancia es usada en suministros para poder rescatar, mantener y curar (En caso de ser necesario) a nuevos animalitos' Component={OfertasCards} datos={recaudaciones} backgroundColor='#1b3034' maxWidth='910px'/>

        </section>
    );
}