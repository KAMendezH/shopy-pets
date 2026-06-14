// CSS
import './css/Space.css';
// ICON
import { MdOutlinePets } from "react-icons/md";

type SpacePropsType = {
    backgroundColor?: string,
    firstColor: string,
    secondColor?: string
}


export default function Space({backgroundColor = "#fff", firstColor, secondColor}: SpacePropsType){

    const totalIcons = Array.from({length:30});

    return(
        <section className='Space' style={{backgroundColor}}>
            {
                totalIcons.map((_, index) =>{
                    const isEven = (index + 1) % 2 !== 0 ;
                    const iconColor = isEven ? firstColor : (secondColor ?? firstColor)
                    return <MdOutlinePets key={index}className='SpaceIcon' style={{color: iconColor}} />
                })
            }
        </section>
    );
};