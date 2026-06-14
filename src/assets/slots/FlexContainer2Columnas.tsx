// TYPES
import type { FlexContainer2ColumnasProps } from "../../types/types";

// PROPS
// BackgoundColor ----> Color
// Left ----> 
// rigth --->
// height ---> Altura

export default function FlexContainer2Columnas({backgroundColor, height  , LeftContent, RightContent}:FlexContainer2ColumnasProps){
    return(
        <section style={{backgroundColor: backgroundColor ? backgroundColor : "#fff", height: height ? height : "100dvh"}}>
            <main>
                <div>
                    {LeftContent}
                </div>
                <div>
                    {RightContent}
                </div>
            </main>
        </section>
    );
};