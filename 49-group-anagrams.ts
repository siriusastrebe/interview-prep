function groupAnagrams(strs: string[]): string[][] {
    const byAlphabetical: Record<string, string[]> = {};
    for (let i=0; i<strs.length; i++) {
        const alphabetized = [...strs[i]].sort().join();
        if (byAlphabetical[alphabetized]) {
            byAlphabetical[alphabetized].push(strs[i]);
        } else {
            byAlphabetical[alphabetized] = [strs[i]]
        }
    }
    return Object.values(byAlphabetical);
};
