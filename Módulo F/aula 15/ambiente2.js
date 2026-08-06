let num = [21, 9, 98, 7, 41]
for (let pos = 0; pos < num.length; pos++) {
    console.log(`A posição ${pos} tem valor ${num[pos]} `)
}

console.log('---------------------------------------')

for (let c in num) {
    console.log(`A posição ${c} tem valor ${num[c]} `)
}