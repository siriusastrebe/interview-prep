type TrieNode = {
    val: string,
    next: Record<string, TrieNode>,
    endOfWord?: boolean  // This node indicates a full word ends here, even if there are more characters in next
}

class Trie {
    root: TrieNode;

    constructor() {
        this.root = { val: '', next: {} }
    }

    insert(word: string): void {
        let node = this.root;
        for (let i=0; i<word.length; i++) {
            const char = word[i];
            if (node.next[char] === undefined) {
                node.next[char] = { val: char, next: {} }
            }
            node = node.next[char];
        }
        node.endOfWord = true;
    }

    search(word: string): boolean {
        let node = this.root;
        for (let i=0; i<word.length; i++) {
            const char = word[i];
            if (node.next[char] === undefined) {
                return false;
            }
            node = node.next[char];
        }
        if (node.endOfWord === true) {
            return true;
        }
        return false;
    }

    startsWith(prefix: string): boolean {
        let node = this.root;
        for (let i=0; i<prefix.length; i++) {
            const char = prefix[i];
            if (node.next[char] === undefined) {
                return false;
            }
            node = node.next[char];
        }
        return true;
    }
}

/**
 * Your Trie object will be instantiated and called as such:
 * var obj = new Trie()
 * obj.insert(word)
 * var param_2 = obj.search(word)
 * var param_3 = obj.startsWith(prefix)
 */
