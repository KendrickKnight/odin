export default function Counter({count,handleClick}) {
    return <button onClick={() => handleClick(count)} >{count}</button>
}