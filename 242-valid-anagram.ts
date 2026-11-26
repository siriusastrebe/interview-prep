function isAnagram(s: string, t: string): boolean {
    if (s === t && s.length > 1) {
        return false; // not an anagram, it's the same word
    }

    if (s.length !== t.length) {
        return false; // not an anagram, one is missing letters
    }

    const lettersInS: Record<string, number> = {};
    const lettersInT: Record<string, number> = {};

    for (let i=0; i<s.length; i++) {
        const c = s[i].toLowerCase();
        if (lettersInS[c] === undefined) {
            lettersInS[c] = 1;
        } else {
            lettersInS[c]++;
        }
    }

    for (let i=0; i<t.length; i++) {
        const c = t[i].toLowerCase();
        if (lettersInT[c] === undefined) {
            lettersInT[c] = 1;
        } else {
            lettersInT[c]++;
        }
    }

    if (Object.keys(lettersInS).some(charS => !Object.keys(lettersInT).some(charT => charS === charT))) {
        return false; // not an anagram, they don't share the same characters
    }

    if (Object.entries(lettersInS).some(([key, value]) => lettersInT[key] !== value)) {
        return false; // not an anagram, has different number of the character 
    }

    return true;
};
