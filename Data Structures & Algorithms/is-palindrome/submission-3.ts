class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let l = 0;
        let r = s.length - 1;

        while (l < r) {
            const ls = s[l].toLocaleLowerCase().charCodeAt(0);
            const rs = s[r].toLocaleLowerCase().charCodeAt(0);
            // console.log(s[l], s[r], l, r)
            if (!(rs >= 48 && rs <= 57) && !(rs >= 97 && rs <= 122)) {
                r--;
                continue;
            }

            if (!(ls >= 48 && ls <= 57) && !(ls >= 97 && ls <= 122)) {
                l++;
                continue;
            }

            if (rs != ls) {
                return false;
            }
            if (rs == ls) {
                // console.log('equal')
                l++;
                r--;
            }
        }

        return true;
    }
}
