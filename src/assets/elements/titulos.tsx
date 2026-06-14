

type TitulosProps = {
    text: string,
    color?: string,
    fontFamily?: string,
    fontSize?: string
    fontWeight?: string ,
    textDecoration?: string,
    textAlign?: "start" | "end" | "left"  | "center",
    marginBottom?: string
}

export default function Titulos({text, color = "#fff", fontFamily = "Playpen Sans, cursive" , fontSize = "2rem", fontWeight = "bold", textDecoration = "none", textAlign = "start", marginBottom}:TitulosProps){
    return(
        <h1 style={{color, fontFamily, fontSize, fontWeight, textDecoration, margin: 0, textAlign, marginBottom}}>{text}</h1>
    );
}