/*
function poui(n) {
    let poui = ""
    if (n % 2 == 0) {
        poui = "PAR "
    } else {
        poui = "IMPAR"
    }
    return poui
}

let res = poui(5)
console.log(res)
*/

function poui(n) {
    let poui = ""
    if (n % 2 == 0) {
        return "PAR "
    } else {
        return "IMPAR"
    }
}

console.log(poui(150))