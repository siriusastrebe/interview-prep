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

function isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
    if (root === null || subRoot === null) {
        return false;
    }

    const treeEquality = (r, s) => {
        if (r === null && s === null) {
            return true;
        } else if (r === null || s === null) {
            return false;
        }

        if (r.val === s.val) {
            return treeEquality(r.left, s.left) && treeEquality(r.right, s.right);
        } else {
            return false;
        }
    }

    if (root.val === subRoot.val) {
        // Roots match, lets check subtrees
        if (treeEquality(root, subRoot)) {
            return true
        } else {
            // Roots don't match, keep doing dfs until we find a matching root
            return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
        }
    } else {
        // Roots don't match, lets dfs root until we find a matching root
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
    }
};
