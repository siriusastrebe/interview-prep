function numIslands(grid: string[][]): number {
    const visited: Record<string, number> = {};
    let islandCount = 0;

    for (let y=0; y<grid.length; y++) {
        for (let x=0; x<grid[y].length; x++) {
            visit(x, y);
        }
    }

    return islandCount;

    function visit (x: number, y: number, islandNumber?: number) {
        if (grid[y] === undefined || grid[y][x] === undefined) {
            return;
        }

        const key = `${x}-${y}`;

        if (visited[key] === undefined) {
            if (grid[y][x] === "1") {
                if (islandNumber === undefined) {
                    islandNumber = islandCount;
                    islandCount++;
                }

                visited[key] = islandNumber;

                visit(x+1, y, islandNumber);
                visit(x-1, y, islandNumber);
                visit(x, y-1, islandNumber);
                visit(x, y+1, islandNumber);
            } else {
                visited[key] = -1;
            }
        }
    }
};
