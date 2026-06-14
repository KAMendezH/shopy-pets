import type { PropsWithChildren } from "react";
// COMPONENTS
import Modal from "../components/modal";
export default function SimpleLayout({children}:PropsWithChildren){
    return(
        <section>
            <Modal />
            {children}
        </section>
    )
}