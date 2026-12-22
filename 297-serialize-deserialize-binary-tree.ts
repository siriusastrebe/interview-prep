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

/*
 * Encodes a tree to a single string.
 */
function serialize(root: TreeNode | null): string {
    let str = '';
    if (root === null) {
        return 'null';
    } else {
        str += `{"val": ${root.val}`
        if (root.left !== null) {
            str += `, "left": ${serialize(root.left)}`;
        }
        if (root.right !== null) {
            str += `, "right": ${serialize(root.right)}`;
        }
        str += '}';
        return str;
    }
};

/*
 * Decodes your encoded data to tree.
 */
function deserialize(data: string): TreeNode | null {
    if (data === 'null') {
        return null;
    } else {
        console.log(data);
        const json = JSON.parse(data);
        return parseJson(json);
    }

    function parseJson(json: any) {
        const val = json.val;
        const left = json.left;
        const right = json.right;

        return new TreeNode(val, left ? parseJson(left) : null, right ? parseJson(right) : null);
    }
};


/**
 * Your functions will be called as such:
 * deserialize(serialize(root));
 */
