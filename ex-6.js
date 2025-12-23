let height = undefined;
let result;

function check(height){
    return height ?? "Height is not defined"
}

console.log(check(result)); //  Result ควรจะได้ออกมาเป็น “Height is not defined”
