import './index.css'
import React, { useState } from 'react';

 function TowerOfHanoi() {
  const [towers, setTowers] = useState([
    [5, 4, 3, 2, 1], // Tower A - starts with all disks
    [],              // Tower B - empty
    []               // Tower C - empty
  ]);
  const [selectedTower, setSelectedTower] = useState(null);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const resetGame = () => {
    setTowers([[5, 4, 3, 2, 1], [], []]);
    setSelectedTower(null);
    setMoves(0);
    setIsWon(false);
  };

  const handleTowerClick = (towerIndex) => {
    if (isWon) return;

    if (selectedTower === null) {
      // Select a tower to move from
      if (towers[towerIndex].length > 0) {
        setSelectedTower(towerIndex);
      }
    } else {
      // Move disk to clicked tower
      if (selectedTower === towerIndex) {
        // Deselect if clicking same tower
        setSelectedTower(null);
      } else {
        // Check if move is valid
        const fromTower = towers[selectedTower];
        const toTower = towers[towerIndex];
        const diskToMove = fromTower[fromTower.length - 1];
        
        if (toTower.length === 0 || diskToMove < toTower[toTower.length - 1]) {
          // Valid move
          const newTowers = towers.map((tower, index) => {
            if (index === selectedTower) {
              return tower.slice(0, -1); // Remove top disk
            } else if (index === towerIndex) {
              return [...tower, diskToMove]; // Add disk to top
            }
            return tower;
          });
          
          setTowers(newTowers);
          setMoves(moves + 1);
          
          // Check win condition (all disks on tower C)
          if (newTowers[2].length === 5) {
            setIsWon(true);
          }
        }
        setSelectedTower(null);
      }
    }
  };

  const getDiskColor = (size) => {
    const colors = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400'];
    return colors[size - 1];
  };

  const getDiskWidth = (size) => {
    const widths = ['w-12', 'w-16', 'w-20', 'w-24', 'w-28'];
    return widths[size - 1];
  };

  return (
    <div className="flex flex-col items-center p-8 bg-gray-900 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-4">Tower of Hanoi</h1>
      
      <div className="mb-4 text-center">
        <p className="text-xl mb-2">Moves: {moves}</p>
        <p className="text-sm text-gray-300">
          Move all disks from left tower to right tower. Only smaller disks can go on top of larger ones.
        </p>
      </div>

      {isWon && (
        <div className="mb-4 p-4 bg-green-600 rounded-lg">
          <p className="text-xl font-bold">Congratulations! You won in {moves} moves!</p>
          <p className="text-sm">Minimum possible moves: 31</p>
        </div>
      )}

      <div className="flex justify-center space-x-8 mb-8">
        {towers.map((tower, towerIndex) => (
          <div key={towerIndex} className="flex flex-col items-center">
            <div className="text-lg font-semibold mb-2">
              Tower {String.fromCharCode(65 + towerIndex)}
              {selectedTower === towerIndex && (
                <span className="ml-2 text-yellow-400">◄ Selected</span>
              )}
            </div>
            
            <div 
              className={`relative w-32 h-64 bg-gray-700 rounded-lg cursor-pointer border-4 transition-colors ${
                selectedTower === towerIndex 
                  ? 'border-yellow-400' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
              onClick={() => handleTowerClick(towerIndex)}
            >
              {/* Tower pole */}
              <div className="absolute left-1/2 top-2 bottom-2 w-2 bg-gray-400 transform -translate-x-1/2"></div>
              
              {/* Disks */}
              {tower.map((diskSize, diskIndex) => (
                <div
                  key={diskIndex}
                  className={`absolute left-1/2 transform -translate-x-1/2 h-6 rounded ${getDiskColor(diskSize)} ${getDiskWidth(diskSize)} border-2 border-gray-800`}
                  style={{
                    bottom: `${8 + diskIndex * 24}px`
                  }}
                >
                  <div className="flex items-center justify-center h-full text-xs font-bold text-gray-800">
                    {diskSize}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={resetGame}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-colors"
      >
        Reset Game
      </button>

      <div className="mt-8 text-center text-sm text-gray-400 max-w-md">
        <p className="mb-2"><strong>How to play:</strong></p>
        <p>1. Click a tower to select it (must have disks)</p>
        <p>2. Click another tower to move the top disk there</p>
        <p>3. You can only place smaller disks on larger ones</p>
        <p>4. Goal: Move all disks to the rightmost tower</p>
      </div>
    </div>
  );
}

export default TowerOfHanoi;
