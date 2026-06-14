// REACT
import type { ReactNode, CSSProperties } from "react";

type SectionPropsType = {
    children: ReactNode,
    imagen?: string,
    position?: "left"| "right" ,
    backgroundColor?: string,
    maxWidth?: string,
    justifyContent?: "auto" | "center" | "start" 
}
export default function Section({children, imagen, position = "left", backgroundColor = "#fff", maxWidth  = "700px", justifyContent = "auto"}:SectionPropsType){

    const styles:  CSSProperties[] = [
        {
            position: "absolute",
            bottom: "-7%",
            left: "-5%",
            height: "350px",
            width: "350px",
            transform: "rotate(10deg)",
            zIndex: 0,
            opacity: ".6"
        },
        {
            position: "absolute",
            right: "-5%",
            bottom: "-2%",
            height: "350px",
            width: "350px",
            transform: "rotate(-10deg)",
            zIndex: 0,
            opacity: ".6"
        }
    ]








    return(
        <section style={{minHeight: "100dvh", display: "flex", justifyContent: "center", backgroundColor, position: "relative", overflow: "hidden"}}>
            <div style={{width: "100%", maxWidth, display: "flex", alignItems: "center", justifyContent}}>
                {  
                   imagen && <img src={imagen} style={position === "left" ? styles[0] : styles[1]}/>
                }
                {children}
            </div>
        </section>
    );
}