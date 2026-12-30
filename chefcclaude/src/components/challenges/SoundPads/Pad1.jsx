
export const Pad1 = ({color, on, toggle, id}) => {
   
  return (
        <button 
            style={{background: color}}
            className={on? 'on' : undefined}
            onClick={() => toggle(id)}
        >
        </button>
  )
}
