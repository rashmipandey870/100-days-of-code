import { TreeNode, serialize, deserialize } from './solution.js';

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3, new TreeNode(4), new TreeNode(5));

const data = serialize(root);
const rebuilt = deserialize(data);
const reSerialized = serialize(rebuilt);

console.log("Serialize/Deserialize Test:", data === reSerialized ? "PASS" : "FAIL");
