function pacificAtlantic(heights: number[][]): number[][] {
    const viewedFromPacific: Record<string, boolean> = {};
    const viewedFromAtlantic: Record<string, boolean> = {};

    for (let r=0; r<heights.length; r++) {
        view(r, 0, 'pacific') // Left hand column
        view(r, heights[r].length - 1, 'atlantic') // right hand column
    }

    for (let c=0; c<heights[0].length; c++) {
        view(0, c, 'pacific') // Top row
        view(heights.length - 1, c, 'atlantic') // Bottom row
    }

    function view(r: number, c: number, from: 'pacific' | 'atlantic') {
        const key = `${r}-${c}`;
        if (from === 'pacific' && viewedFromPacific[key] === true) {
            return
        }
        if (from === 'atlantic' && viewedFromAtlantic[key] === true) {
            return
        }

        if (from === 'pacific') {
            viewedFromPacific[key] = true;
        }        
        if (from === 'atlantic') {
            viewedFromAtlantic[key] = true;
        }

        const height = heights[r][c];

        const neighbors = [[r+1, c], [r-1, c], [r, c+1], [r, c-1]];
        for (let i=0; i<neighbors.length; i++) {
            const neighbor = neighbors[i];
            const nr = neighbor[0];
            const nc = neighbor[1];
            if (heights[nr] && heights[nr][nc] !== undefined) {
                const nHeight = heights[nr][nc];
                if (nHeight >= height) {
                    view(nr, nc, from);
                }
            }
        }
    }

    return Object.keys(viewedFromPacific).filter(vp => Object.keys(viewedFromAtlantic).some(va => vp === va)).map(v => v.split('-').map(Number));
};
