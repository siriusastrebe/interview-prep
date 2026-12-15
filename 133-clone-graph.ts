/**
 * Definition for _Node.
 * class _Node {
 *     val: number
 *     neighbors: _Node[]
 * 
 *     constructor(val?: number, neighbors?: _Node[]) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.neighbors = (neighbors===undefined ? [] : neighbors)
 *     }
 * }
 * 
 */


function cloneGraph(node: _Node | null): _Node | null {
	if (node === null) {
        return null;
    }

    const visited = new Map<_Node, _Node>();

    const cloneNode = (node: _Node) => {
        const newNode = new _Node(node.val, []);

        visited.set(node, newNode);

        for (let i=0; i<node.neighbors.length; i++) {
            if (node.neighbors[i] !== null) {
                if (!visited.has(node.neighbors[i])) {
                    newNode.neighbors.push(cloneNode(node.neighbors[i]));
                } else {
                    newNode.neighbors.push(visited.get(node.neighbors[i]));
                }
            }
        }

        return newNode;
    }

    return cloneNode(node);
};
