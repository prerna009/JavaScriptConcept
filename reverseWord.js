const str = 'you.love.I'; // I.love.you

function reverseWord(str) {
    let temp = '', word ='';

    for (let i=0;i<str.length;i++) {
        if (str[i] === '.') {
            temp = '.' + word + temp;
            word = '';
        } else {
            word += str[i];
        }
    }

    if (word != "") {
        temp = word + temp;
    }

    return temp;
}

console.log(reverseWord(str));