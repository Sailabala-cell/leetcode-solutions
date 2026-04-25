/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    let start = 0, end = 0;

    function expand(l,r){
        while(l>=0 && r<s.length && s[l]===s[r]){
            l--;
            r++;
        }
        return r-l-1;
    }

    for(let i=0; i<s.length;i++ ){
       let len1=expand(i,i)
       let len2=expand(i,i+1)

       let maxL= Math.max(len1,len2)

       if(maxL > end - start){
        start = i - Math.floor((maxL-1)/2)
        end = i + Math.floor(maxL/2)
       }
      
    }
     return s.substring(start,end+1)
};
longestPalindrome("babad")
