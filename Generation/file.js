let generatedGroups = [];
let numberOfGroups = 10;
let digitsPerGroup = 4;

for (let i = 0; i < numberOfGroups; i++) {

    let randomNumber = "";

    for (let j = 0; j < digitsPerGroup; j++) {
        randomNumber += Math.floor(Math.random() * 10);
    }

    // Check that the group has not been generated before
    if (generatedGroups.includes(randomNumber)) {
        i--;
        continue;
    }

    generatedGroups.push(randomNumber);

    console.log(randomNumber);
}