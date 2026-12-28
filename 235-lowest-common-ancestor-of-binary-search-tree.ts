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

function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
	// DFS
    // At each level, recursion returns 0 if neither p or q are descendants, 1 if p or q is a descendant, and 2 if both are descendants
    let lowestCommonAncestor: TreeNode | null = null;

    const dfs = (node: TreeNode | null) => {
        if (node === null) {
            return 0;
        }
        let descendantScore = 0;

        if (node === p || node === q) {
            descendantScore = 1 + dfs(node.left) + dfs(node.right);
        } else {
            descendantScore = dfs(node.left) + dfs(node.right);
        }

        if (descendantScore >= 2 && lowestCommonAncestor === null) {
            lowestCommonAncestor = node;
        }

        return descendantScore;
    }

    dfs(root);

    return lowestCommonAncestor;
};
