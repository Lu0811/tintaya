interface Props {
  texto: string
}

const COLUMNAS = 5
const REPETICIONES = 6

export function MarcaAgua({ texto }: Props) {
  const tira = Array.from({ length: REPETICIONES }, () => texto).join(' · ')

  return (
    <div className="marca-agua" aria-hidden="true">
      {Array.from({ length: COLUMNAS }, (_, columna) => (
        <span className="marca-agua__columna" key={columna}>
          {tira}
        </span>
      ))}
    </div>
  )
}
