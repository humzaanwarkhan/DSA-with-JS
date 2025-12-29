function twoSum(numbers, target){
    let visited = {}

    for(let currentIndex=0; currentIndex<numbers.length; currentIndex++){

        let currentNumber = numbers[currentIndex];
        let requiredNumber = target - currentNumber;

        if(visited[requiredNumber] !== undefined){
            return [visited[requiredNumber], currentIndex]
        } 

        visited[currentNumber] = currentIndex;
    }

    return "No pair found...";
}

console.log(twoSum([2,1,7,8,4], 12));