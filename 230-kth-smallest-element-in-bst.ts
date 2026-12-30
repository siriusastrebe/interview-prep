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

function kthSmallest(root: TreeNode | null, k: number): number {
    let target: TreeNode | null = null;
    let count = 0;

    const dfs = (node: TreeNode | null) => {
        // In-order traversal (left, root, right)
        if (node.left) {
            dfs(node.left);
        }

        count++;
        if (count === k) {
            target = node;
        }
        
        if (node.right) {
            dfs(node.right);
        }
    }

    dfs(root)

    return target.val;
};
