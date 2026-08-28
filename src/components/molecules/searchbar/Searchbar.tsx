import { useState } from "react"
import { TextInput } from "../../atoms/textInput/TextInput"
import { Typography } from "../../atoms/typography/Typography"
interface Props{
    value:string,
    placeholder:string,
    onChange:(value:string)=>void,
}

export const SearchBar=({value,placeholder,onChange}:Props)=>{
     return (
       <>
        <Typography>Search</Typography>
        <TextInput  value={value} placeholder={placeholder}  onChange={onChange}/>
       </>
     )
}