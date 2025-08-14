function  onlyCharacter( str ) {
    if(typeof str !== "string"){
        return "Invalid";
    }
    let freshStr = "";
    for(const char of str){
        if(char !== " "){
            freshStr = freshStr + char;
        }
    }
    freshStr = freshStr.toUpperCase();
    return freshStr;
}