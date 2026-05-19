function lexer(input) {
    const tokens = []
    let cursor = 0

    while (cursor < input.length) {
        let char = input[cursor]

        //skip whitespace
        if(/\s/.test(char)) {
            cursor++
            continue
        }

        if(/[a-zA-Z]/.test(char)){
            let word = ''
            while (cursor < input.length && /[a-zA-Z0-9]/.test(char)){
                word += char
                char = input[++cursor]
            }

            if(word === "here" || word === "show"){
                tokens.push({type: 'keyword', value: word})
            }else{
                tokens.push({type: 'identifier', value: word})
            }
            continue
        }
        if(/[0-9]/.test(char)){
            let num = ''
            while (/[0-9]/.test(char)){
                num += char
                char = input[++cursor]
            }
            tokens.push({type: 'number', value: parseInt(num)})
            continue;
        }

        if(/[\+\-\*\/=]/.test(char)){
            tokens.push({type: 'operator', value: char})
            cursor++
        }
    }
    return tokens
}

function compiler(input) {
    const tokens = lexer(input)
    const ast = parser(tokens)
    console.log(tokens)
}
let code = `
here x = 5
here y = 5
here z = x + y
show z`

compiler(code)