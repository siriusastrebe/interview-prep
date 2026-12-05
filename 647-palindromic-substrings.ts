function countSubstrings(s: string): number {

    let palindromesCount = 0;
    for (let i=0; i<s.length; i++) {
        palindromesCount += getPalindromesCount(s, i, i); // odd
        palindromesCount += getPalindromesCount(s, i, i+1); // evens
    }

    function getPalindromesCount(s, left: number, right: number) {
        let palindromesCount = 0;
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            palindromesCount++;
            left--;
            right++;
        }
        return palindromesCount;
    }
    return palindromesCount;
};
    
