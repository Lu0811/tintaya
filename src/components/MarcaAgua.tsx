interface Props {
  texto: string
}

export function MarcaAgua({ texto }: Props) {
  return (
    <div className="marca-agua" aria-hidden="true">
      <span className="marca-agua__palabra">{texto}</span>
    </div>
  )
}
