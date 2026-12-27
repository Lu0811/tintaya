interface Props {
  texto: string
}

export function MarcaAgua({ texto }: Props) {
  return (
    <div className="marca-agua" aria-hidden="true">
      <span className="marca-agua__palabra">
        {Array.from(texto).map((letra, indice) => (
          <span className="marca-agua__letra" key={indice}>
            {letra}
          </span>
        ))}
      </span>
    </div>
  )
}
