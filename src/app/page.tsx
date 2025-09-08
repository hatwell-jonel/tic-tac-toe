"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useGameStore } from "@/stores/game-store"
import ThemeToggler from "@/components/theme-toggle"
import { useEffect } from "react"

export default function TicTacToe() {
  const { board, currentPlayer, winner, isDraw, scores, makeMove, resetGame, resetScores } = useGameStore()

  // 🎨 Custom cursor setup
  useEffect(() => {
    const cursorSvg =
      currentPlayer === "X"
        ? encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
            <text x="50%" y="50%" dy=".35em" text-anchor="middle" font-size="28" font-family="Arial" fill="blue">X</text>
          </svg>`)
        : encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
            <text x="50%" y="50%" dy=".35em" text-anchor="middle" font-size="28" font-family="Arial" fill="red">O</text>
          </svg>`)

    document.body.style.cursor = `url("data:image/svg+xml,${cursorSvg}") 16 16, auto`

    return () => {
      document.body.style.cursor = "auto" // reset when unmounted
    }
  }, [currentPlayer])

  const getGameStatus = () => {
    if (winner) return `Player ${winner} wins! 🎉`
    if (isDraw) return "It's a draw! 🤝"
    return `Player ${currentPlayer}'s turn`
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-balance">TIC TAC TOE</CardTitle>

          <div className="flex justify-center gap-6 mt-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">X</div>
              <div className="text-xl font-semibold">{scores.X}</div>
              <div className="text-xs text-muted-foreground">Player X</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600">O</div>
              <div className="text-xl font-semibold">{scores.O}</div>
              <div className="text-xs text-muted-foreground">Player O</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            <Badge variant={winner || isDraw ? "secondary" : "default"} className="text-lg px-4 py-2">
              {getGameStatus()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-3">
            {board.map((cell, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full aspect-square h-24 text-4xl font-bold hover:bg-accent transition-colors bg-transparent flex items-center justify-center rounded-none !cursor-[inherit]"
                onClick={() => makeMove(index)}
                disabled={!!cell || !!winner || isDraw}
              >
				{cell && (
					<span className={cell === "X" ? "text-blue-500" : "text-red-500"}>
					{cell}
					</span>
				)}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button onClick={resetGame} className="flex-1" variant={winner || isDraw ? "default" : "secondary"}>
              {winner || isDraw ? "Play Again" : "Reset Game"}
            </Button>
            <Button onClick={resetScores} variant="outline" size="sm">
              Reset Scores
            </Button>
            <ThemeToggler />
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>Click on any empty cell to make your move</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
