import type { ReactNode } from "react"

interface Props{
    children:ReactNode,
    onClick:()=>void
}
export const Button=({children,onClick}:Props)=>{
    return (
        <button onClick={onClick}>{children}</button>
    )
}