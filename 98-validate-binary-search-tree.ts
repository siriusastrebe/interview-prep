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

function isValidBST(root: TreeNode | null): boolean {
    if (root === null) {
        return true;
    }

    const leftValid = root.left ? isNodeWithinRange(root.left, -Infinity, root.val) : true;
    const rightValid = root.right ? isNodeWithinRange(root.right, root.val, Infinity) : true;
    return leftValid && rightValid;

    function isNodeWithinRange(node: TreeNode | null, left: number, right: number) {
        if (node.val <= left) {
            return false;
        }
        if (node.val >= right) {
            return false;
        }
        const leftValid = node.left ? isNodeWithinRange(node.left, left, node.val) : true; 
        const rightValid = node.right ? isNodeWithinRange(node.right, node.val, right): true;
        return leftValid && rightValid;
    }
};
