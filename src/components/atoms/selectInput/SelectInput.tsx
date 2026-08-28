interface Props{
    value:string,
    placeholder:string,
    onChange:(value:string)=>void,
    options:string[]

}
export const SelectInput=({value,placeholder,onChange,options}:Props)=>{
    return (
        <select value={value} aria-placeholder={placeholder} onChange={(e) => onChange(e.target.value)}>
            {options.map((item)=>(
                <option>{item}</option>
            ))}

        </select>
    )
}