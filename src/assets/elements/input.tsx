
type InputPropsType = {
    textArea?: boolean,
    setState: (estado:string) => void,
    text?: string,
    borderRadius?: string,
    backgroundColor?: string,
    name: string,
    height?: string,
    marginBottom?: string,
    color?: string,
}

export default function Input({textArea = false, text, borderRadius, backgroundColor = "transparent", setState, name, height = "2.5rem", marginBottom = ".5rem", color = "#000"}: InputPropsType){

    

    return(
        <span>
            {
                text ?? <p>{text}</p>
            }
            {
                textArea 
                ? <textarea style={{padding: ".3rem",marginBottom, borderRadius, backgroundColor, width: "100%", height, border: "none", resize: "none", color}} name={name} /> 
                : <input style={{padding: ".3rem",marginBottom, borderRadius, backgroundColor, width: "100%", height, border: "none", color}} name={name} type="text" onChange={(e) => setState(e.target.value)}/>
            }
        </span>
    );
}