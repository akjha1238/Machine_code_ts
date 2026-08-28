interface Props{
    value:string,
    placeholder:string,
    onChange:(value:string)=>void,
}
export const TextInput=({value,placeholder,onChange}:Props)=>{
return (
    <input type="text" value={value} placeholder={placeholder} onChange={(e)=>onChange(e.target.value)} />
)
}