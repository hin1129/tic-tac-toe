import React from 'react'
import { useState } from 'react'

const Board = () => {
    const [grid, setGrid] = useState(Array(9).fill(""))
    const [count, setCount] = useState(0)
    const [history, setHistory] = useState("")

    const toWin = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ]

    const checkToWin = (grid) => {
        for (let [a, b, c] of toWin) {
            if (grid[a] && grid[a] === grid[b] && grid[a] === grid[c]) {
                return grid[a]
            }
        }

        return null
    }

    const winner = checkToWin(grid)
    const draw = !winner && grid.every(cell => cell !== "")

    const handleClick = (index) => {
        const newGrid = [...grid]

        if (newGrid[index] !== "") return
        if (checkToWin(grid)) return

        if (count % 2 === 0) { newGrid[index] = "X" } else { newGrid[index] = "O" }

        setGrid(newGrid)
        setCount(count + 1)
    }

    const handleReset = () => {
        setGrid(Array(9).fill(""))
        setCount(0)
    }

    return (
        <>

            <div>
                <button className="square" onClick={() => handleClick(0)}>
                    {grid[0]}
                </button>
                <button className="square" onClick={() => handleClick(1)}>
                    {grid[1]}
                </button>
                <button className="square" onClick={() => handleClick(2)}>
                    {grid[2]}
                </button>
            </div>

            <div>
                <button className="square" onClick={() => handleClick(3)}>
                    {grid[3]}
                </button>
                <button className="square" onClick={() => handleClick(4)}>
                    {grid[4]}
                </button>
                <button className="square" onClick={() => handleClick(5)}>
                    {grid[5]}
                </button>
            </div>

            <div>
                <button className="square" onClick={() => handleClick(6)}>
                    {grid[6]}
                </button>
                <button className="square" onClick={() => handleClick(7)}>
                    {grid[7]}
                </button>
                <button className="square" onClick={() => handleClick(8)}>
                    {grid[8]}
                </button>
            </div>

            <button id="reset" onClick={handleReset}>
                reset
            </button>

            <p>Winner: {winner}</p>
            {draw && <p>draw</p>}
        </>
    )
}

export default Board