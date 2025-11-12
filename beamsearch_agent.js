///Beam Search agent

// Function to check if a certain position can go in a certain place on a board
function occupiedOnBoard (type, x, y, dir, board) {
    let result = false;
    eachblock(type, x, y, dir, function(x, y) {
       if ((x < 0) || (x >= nx) || (y < 0) || (y >= ny) || board[x][y])
           result = true;
    });
    return result
}

// Function to get the drop position of the piece on a specific board
function getDropPositionOnBoard (piece, x, board) {
    if (occupiedOnBoard(piece.type, x, 0, piece.dir, board))
        return -1;

    let y = 0;
    while (!occupiedOnBoard(piece.type, x, y + 1, piece.dir, board)) {
        y++;
    }
    return y;
}

function getPossibleMovesSpecificBoard(piece, current_board) {
    let moves = [];
    // For each rotation of the piece
    for (let dir = 0; dir < 4; dir++) {
        piece.dir = dir;
        // For each horizontal position
        for (let x = -3; x < nx; x++) { ///Change the way it is perceived 0 to -3, due to the way shapes are stored in bits
            let y = getDropPositionOnBoard(piece, x, current_board);
            if (y === -1)
                continue;

            let new_blocks = copyBlocks(current_board);
            eachblock(piece.type, x, y, piece.dir, function(x, y) {
                new_blocks[x][y] = piece.type;
            });

            moves.push({piece: structuredClone(piece), x: x, y: y, board: new_blocks});
            // console.log([x, y])
        }
    }
    return moves;
}

function selectBestMoveSecondPieceScore (firstmove, piecetwo) {
    let moves = getPossibleMovesSpecificBoard(piecetwo, firstmove.board);
    let bestScore = -Infinity;
    moves.forEach(move => {
        let score = evaluateBoard(move.board);
        if (score > bestScore)
            bestScore = score;
    });

    return bestScore;
}

function selectBestMoveFirstPiece (piece) {
    let moves = getPossibleMovesSpecificBoard(piece, blocks);
    let bestMove = null;
    let bestScore = -Infinity;
    moves.forEach(move => {
        let secondmove = selectBestMoveSecondPieceScore(move, next);
        if (secondmove > bestScore) {
            bestScore = secondmove;
            bestMove = move;
        }
    });

    return bestMove;
}

function beamsearch_agent () {
    let bestMove = selectBestMoveFirstPiece(current);
    if (bestMove) {
        let dropY = getDropPositionOnBoard(bestMove.piece, bestMove.x, blocks);
        current.x = bestMove.x;
        current.y = dropY;
        current.dir = bestMove.piece.dir;
        drop();
    }
}