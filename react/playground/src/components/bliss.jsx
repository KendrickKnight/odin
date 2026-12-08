export default function bliss({title,list}){
    return <>
        <h2>{title}</h2>
        <ul> {list.map((item) => <li>{item}</li>)} </ul>
    </>
}