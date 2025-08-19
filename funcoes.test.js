const funcoes = require ('./funcoes')

test('o nome da pessoa é ana', function(){
    const nome = funcoes.obterNome()

    expect(nome).toBe('Ana')
})
test('A soma de 5 + 3 e igual 8', function(){
    const somar = funcoes.somar()

    expect(somar).toBe(8)
})
test('A multiplicação de 4 * 2  e igual 8', function(){
    const multiplicar = funcoes.multiplicar()

    expect(multiplicar).toBe(8)
})
test('a divisão de 10/2 é igual a 5', function(){
    const dividir = funcoes.dividir()

    expect(dividir).toBe(5)
})
test('a idade dele é 20 anos', function(){
    const obterIdade = funcoes.obterIdade()

    expect(obterIdade).toBe(20)
})
