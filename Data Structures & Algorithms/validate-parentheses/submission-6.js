class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let paran = {
            ')':'(',
            '}':'{',
            ']':'['
        }

        let stack = [];

        for(let i=0; i<s.length; i++) {
            if(paran[s[i]]) {
                if(stack[stack.length-1] == paran[s[i]]) {
                    stack.pop();
                }
                else return false;
            }
            else stack.push(s[i]);
        }

        return !Boolean(stack.length);
    }
}
