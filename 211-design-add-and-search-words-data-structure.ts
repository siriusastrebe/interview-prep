type TrieNode = {
    next: Record<string, TrieNode>,
    endOfWord?: boolean,
}
class Trie {
    root: TrieNode;

    constructor() {
        this.root = { next: {} }
    }
    insert(word: string): void {
        let node = this.root;

        for (let i=0; i<word.length; i++) {
            const char = word[i];
            if (node.next[char] === undefined) {
                node.next[char] = { next: {} }
            }
            node = node.next[char];
        }
        node.endOfWord = true;
    }
    search(word: string, node?: TrieNode): boolean {
        if (node === undefined) node = this.root;
        
        if (word.length === 0) {
            return !!node.endOfWord;
        }

        const char = word[0];
        if (char === '.') {
            const anyChar = Object.values(node.next)
            return anyChar.some(trie => this.search(word.substring(1), trie));
        } else if (node.next[char] !== undefined) {
            return this.search(word.substring(1), node.next[char]);
        } else {
            return false;
        }
    }
}

class WordDictionary {
    dictionaryTrie: Trie

    constructor() {
        this.dictionaryTrie = new Trie();
    }

    addWord(word: string): void {
        this.dictionaryTrie.insert(word);
    }

    search(word: string): boolean {
        return this.dictionaryTrie.search(word);
    }
}

/**
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */
