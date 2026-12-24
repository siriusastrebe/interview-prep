/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

function maxPathSum(root: TreeNode | null): number {
    let best = -Infinity;

    const gain = (node: TreeNode | null) => {
        if (node === null) {
            return 0;
        }

        const left = Math.max(gain(node.left), 0);
        const right = Math.max(gain(node.right), 0);

        best = Math.max(best, node.val + left + right);

        return node.val + Math.max(left, right);
    }

    gain(root);

    return best;
};
