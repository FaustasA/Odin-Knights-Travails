function knightMoves (start, end){
    const moves = [
        [ 2, 1], [ 2, -1],
        [-2, 1], [-2, -1],
        [ 1, 2], [ 1, -2],
        [-1, 2], [-1, -2]
    ];

    function isValid([x, y]){
        return x >= 0 && x <= 7 && y >= 0 && y <= 7;
    }

    const queue = [];
    const visited = new Set();

    queue.push({position: start, path: [start]});
    visited.add(start.toString());

    while(queue.length > 0){
        const {position, path} = queue.shift();
        const[x, y] = position;

        if(x === end[0] && y ===end[1]){
            console.log(`${path.length - 1}moves! Path:`);
            path.forEach(square => console.log(square));
            return path;
        }

        for(let [dx, dy] of moves){
            const next = [x + dx, y + dy];

            if(isValid(next) && !visited.has(next.toString())){
                visited.add(next.toString());
                queue.push({position: next, path: [...path, next]});
            }
        }
    }
}

knightMoves([3,3], [4,3]);
console.log('---------');
knightMoves([0,0], [7, 7]);