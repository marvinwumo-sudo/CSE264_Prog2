document.addEventListener('DOMContentLoaded', function() {
   
    var puzzle = document.getElementById('puzzle');
    var cells = [];

    
    var blankRow;
    var blankCol;


    
    function initializePuzzle() {
        // Clear any existing content
        puzzle.innerHTML = '';

        
        var numbers = [];
        for (var i = 1; i <= 15; i++) {
            numbers.push(i);
        }
        numbers.push('');

    
        var index = 0;
        for (var i = 0; i < 4; i++) {
            
            var row = puzzle.insertRow();

            for (var j = 0; j < 4; j++) {
                
                var cell = row.insertCell();

                cell.textContent = numbers[index];
                cells.push(cell);

                cell.classList.add('puzzle-cell');

                if (numbers[index] === '') {
                    blankRow = i;
                    blankCol = j;
                }
                index++;
            }
        }

  

        // Add click event listener to each cell
        cells.forEach(function(cell) {
            cell.addEventListener('click', function() {
                var clickedRow = this.parentNode.rowIndex;
                var clickedCol = this.cellIndex;

                
                if ((clickedRow === blankRow && Math.abs(clickedCol - blankCol) === 1) ||
                    (clickedCol === blankCol && Math.abs(clickedRow - blankRow) === 1)) {
                   
                    var temp = this.textContent;
                    this.textContent = '';
                    puzzle.rows[blankRow].cells[blankCol].textContent = temp;

                    
                    blankRow = clickedRow;
                    blankCol = clickedCol;

                    if (isPuzzleSolved()) {
                        puzzle.style.backgroundColor = 'lightgreen'; 
                    }else{
                        puzzle.style.backgroundColor = '';

                    }
                }
            });
        });
    }

    // Call the initializePuzzle function to set up the puzzle grid
    initializePuzzle();

    // Event handler for the Reset button
    var resetButton = document.getElementById('reset-btn');
    resetButton.addEventListener('click', function() {
        
        initializePuzzle(); // Reinitialize 
    });

    // Function to check if the puzzle is solved
    function isPuzzleSolved() {
        var num = 1;
        for (var i = 0; i < 4; i++) {
            for (var j = 0; j < 4; j++) {
                if (puzzle.rows[i].cells[j].textContent !== '') {
                    if (parseInt(puzzle.rows[i].cells[j].textContent) !== num) {
                        return false;
                    }
                } else {
                    if (!(i === 3 && j === 3)) { // Check if the blank cell is at the bottom right corner
                        return false;
                    }
                }
                num++;
            }
        }
        return true;
    }

    // Function to sramble the puzzle by performing random valid moves
    function scramblePuzzle() {
        puzzle.style.backgroundColor = '';
        var moves = 1000; 

        for (var i = 0; i < moves; i++) {
            
            var neighbors = getBlankCellNeighbors();

            
            var randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];

            
            var temp = puzzle.rows[randomNeighbor[0]].cells[randomNeighbor[1]].textContent;
            puzzle.rows[randomNeighbor[0]].cells[randomNeighbor[1]].textContent = '';
            puzzle.rows[blankRow].cells[blankCol].textContent = temp;

            
            blankRow = randomNeighbor[0];
            blankCol = randomNeighbor[1];
        }
    }

    // Function to get the neighboring cells of the blank cell
    function getBlankCellNeighbors() {
        var neighbors = [];

        if (blankRow > 0) {
            neighbors.push([blankRow - 1, blankCol]); // Top neighbor
        }
        if (blankRow < 3) {
            neighbors.push([blankRow + 1, blankCol]); // Bottom neighbor
        }
        if (blankCol > 0) {
            neighbors.push([blankRow, blankCol - 1]); // Left neighbor
        }
        if (blankCol < 3) {
            neighbors.push([blankRow, blankCol + 1]); // Right neighbor
        }

        return neighbors;
    }

    // Event handler for the Scramble button
    var scrambleButton = document.getElementById('scramble-btn');
    scrambleButton .addEventListener('click', function() {
        
        scramblePuzzle(); 
    });

});