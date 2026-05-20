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

        if(/[+\-*\/=]/.test(char)){
            tokens.push({type: 'operator', value: char})
            cursor++
        }
    }
    return tokens
}

function parser(tokens) {
    const ast = {
        type: 'Program',
        body : []
    };
    while (tokens.length > 0) {
        let token = tokens.shift()

        if(token.type === 'keyword' && token.value === 'here'){
            let declaration = {
                type: 'Declaration',
                name: tokens.shift().value,
                value: null
            }
            //check for assignment
            if(tokens[0].type === 'operator' && tokens[0].value === '='){
                tokens.shift()

                let expression = ''
                while(tokens.length > 0 && tokens[0].type !== 'keyword'){
                    expression += tokens.shift().value
                }
                declaration.value = expression.trim()
            }
            ast.body.push(declaration)
        }

        if(token.type === 'keyword' && token.value === 'show'){
            ast.body.push({type: 'Print', value: tokens.shift().value})
        }
    }
    return ast
}

function compiler(input) {
    const tokens = lexer(input)
    const ast = parser(tokens)
    console.log(ast)
}
let code = `
here x = 5
here y = 9
here z = x + y
show z`

compiler(code)