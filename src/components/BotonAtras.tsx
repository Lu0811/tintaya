interface Props {
  alAtras: () => void
}

export function BotonAtras({ alAtras }: Props) {
  return (
    <button
      type="button"
      className="boton-atras"
      onClick={alAtras}
      aria-label="Volver a la pantalla anterior"
    >
      <svg
        className="boton-atras__icono"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M14.5 5.5 8 12l6.5 6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Atrás</span>
    </button>
  )
}
