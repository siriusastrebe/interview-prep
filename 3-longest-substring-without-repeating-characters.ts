function lengthOfLongestSubstring(s: string): number {
    let longest = 0;
    let left = 0;
    const seen: Record<string, number> = {};

    for (let i=0; i<s.length; i++) {
        if (seen[s[i]] === undefined || seen[s[i]] < left) {
            longest = Math.max(i - left + 1, longest);
        } else if (seen[s[i]] >= left) {
            left = seen[s[i]] + 1;
        }
        seen[s[i]] = i;
    }

    return longest;
}
