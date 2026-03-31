export default function GameBoard({ onSelectSquare, board }) {
  //Se utilizan los map para poder renderizar el tablero de juego a partir del estado del mismo,
  //donde el primero itera sobre las filas del tablero y el segundo sobre las columnas de cada fila, 
  //renderizando un boton para cada casilla del tablero.
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button
                  onClick={() => onSelectSquare(rowIndex, colIndex)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
