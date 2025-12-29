function firstChar(str){

    let visited = {}

    for(let i=0; i<str.length; i++){

        let ch = str[i].toLowerCase();

        if(visited[ch] !== undefined){
            return ch;
        }
        visited[ch] = i;
    }
    return "none"
}

console.log(firstChar("Abca"))