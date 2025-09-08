import { create } from "zustand"

type Player = "X" | "O" | null
type Board = Player[]

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6], // diagonals
]

interface GameState {
  board: Board
  currentPlayer: "X" | "O"
  winner: Player
  isDraw: boolean
  scores: { X: number; O: number }

  // Actions
  makeMove: (index: number) => void
  resetGame: () => void
  resetScores: () => void
  checkWinner: (board: Board) => Player
}

export const useGameStore = create<GameState>((set, get) => ({
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  isDraw: false,
  scores: { X: 0, O: 0 },

  checkWinner: (board: Board): Player => {
    for (const [a, b, c] of WINNING_COMBINATIONS) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a]
      }
    }
    return null
  },

  makeMove: (index: number) => {
    const { board, currentPlayer, winner, isDraw, checkWinner } = get()

    if (board[index] || winner || isDraw) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer

    const gameWinner = checkWinner(newBoard)

    if (gameWinner) {
      set((state) => ({
        board: newBoard,
        winner: gameWinner,
        scores: { ...state.scores, [gameWinner]: state.scores[gameWinner] + 1 },
      }))
    } else if (newBoard.every((cell) => cell !== null)) {
      set({ board: newBoard, isDraw: true })
    } else {
      set({
        board: newBoard,
        currentPlayer: currentPlayer === "X" ? "O" : "X",
      })
    }
  },

  resetGame: () => {
    set({
      board: Array(9).fill(null),
      currentPlayer: "X",
      winner: null,
      isDraw: false,
    })
  },

  resetScores: () => {
    set({ 
      board: Array(9).fill(null),
      currentPlayer: "X",
      winner: null,
      isDraw: false,
      scores: {
        X: 0, 
        O: 0 
      } 
    })
  },
}))
