class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let maxPile = -1;
        for(let i=0; i<piles.length; i++) {
            maxPile = Math.max(maxPile, piles[i]);
        }

        let result = maxPile;
        let start = 1, end = maxPile;
        while(start <= end) {
            let mid = Math.floor((start+end)/2);
            let eatingTime = 0;
            for(let i=0; i<piles.length; i++) {
                eatingTime += Math.ceil(piles[i]/mid); 
            }

            if(eatingTime > h) {
                start = mid+1;
            }
            else {
                result = Math.min(result, mid);
                end = mid-1;
            }
        }

        return result;
    }
}
