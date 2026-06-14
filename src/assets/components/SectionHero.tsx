import type { ReactNode } from 'react';

type SectionHeroProps = {
    children: ReactNode,
    backgroundColor: string
}

export default function SectionHero({children, backgroundColor}:SectionHeroProps){
    return(
        <section style={{height: "100dvh", backgroundColor}}>
            {children}
        </section>
    );
};