var findKthPositive = function(arr, k) {
    let num = 1;

    while (k > 0) {

        if (!arr.includes(num)) {
            k--;
        }

        if (k == 0) {
            return num;
        }

        num++;
    }
};
console.log(findKthPositive([2, 3, 4, 7, 11], 5));
