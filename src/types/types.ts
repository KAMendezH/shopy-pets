// REACT
import type {ReactNode, ElementType} from 'react';
// TIPO DE REACT ICONS
import type {IconType} from 'react-icons';
// FlexContainer2Columnas
export type FlexContainer2ColumnasProps = {
    backgroundColor: string | null,
    LeftContent: ReactNode,
    RightContent: ReactNode,
    height: string | null
}


// SectionCarrusel
export type SectionCarruselProps = {
    backgroundColor?: string,
    height?: string,
    titulo: string,
    padding?: string,
    texto?: string,
    textoBoton?: string,
    maxWidth?: string,
    Component: ElementType,
    minHeight?: string,
    datos: Object[]
}

// Etiqueta
export type EtiquetaProps = {
    Icono?: IconType,
    texto: string,
    backgroundColor?: string,
    borderColor?: string,
    border?: string,
    fontFamily?: string,
    justifyContent?: string,
    textDecoration?: string,
}