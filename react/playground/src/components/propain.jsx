export default function Propain(props) {
    const style = {
        color: props.color,
        fontSize: props.fontSize
    }

    const hello = <h2>Hello <span style={style}>{props.text}</span></h2>
    const boomBut = <button onClick={props.handleClick}>BOOM!</button>

    return <>
        {props.handleClick != undefined ? boomBut : hello}
    
    </>
}