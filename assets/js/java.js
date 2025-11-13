function exercicio1() {
    const n = parseInt(document.getElementById('num1').value);
    let resultado = '';
    for (let i = 1; i <= n; i++) {
        resultado += i + ' ';
    }
    document.getElementById('resultado1').innerText = resultado;
    console.log('Exercício 1 - Números de 1 a N:', resultado);
}

function exercicio2() {
    const n = parseInt(document.getElementById('num2').value);
    let soma = 0;
    for (let i = 1; i <= n; i++) {
        soma += i;
    }
    document.getElementById('resultado2').innerText = 'Soma: ' + soma;
    console.log('Exercício 2 - Soma dos N primeiros números:', 'Soma: ' + soma);
}

function exercicio3() {
    const n = parseInt(document.getElementById('num3').value);
    let resultado = '';
    for (let i = 2; i <= n; i += 2) {
        resultado += i + ' ';
    }
    document.getElementById('resultado3').innerText = resultado;
    console.log('Exercício 3 - Números pares até N:', resultado);
}

function exercicio4() {
    const n = parseInt(document.getElementById('num4').value);
    let resultado = '';
    for (let i = 1; i <= 10; i++) {
        resultado += n + ' x ' + i + ' = ' + (n * i) + '\n';
    }
    document.getElementById('resultado4').innerText = resultado;
    console.log('Exercício 4 - Tabuada:', resultado);
}

function exercicio5() {
    const nums = [
        parseFloat(document.getElementById('num5a').value),
        parseFloat(document.getElementById('num5b').value),
        parseFloat(document.getElementById('num5c').value),
        parseFloat(document.getElementById('num5d').value),
        parseFloat(document.getElementById('num5e').value)
    ];
    let soma = 0;
    for (let i = 0; i < nums.length; i++) {
        soma += nums[i];
    }
    const media = soma / nums.length;
    document.getElementById('resultado5').innerText = 'Média: ' + media;
    console.log('Exercício 5 - Média de 5 números:', 'Média: ' + media);
}

function exercicio6() {
    const n = parseInt(document.getElementById('num6').value);
    let resultado = '';
    for (let i = n; i >= 1; i--) {
        resultado += i + ' ';
    }
    document.getElementById('resultado6').innerText = resultado;
    console.log('Exercício 6 - Contagem regressiva:', resultado);
}

function exercicio7() {
    const n = parseInt(document.getElementById('num7').value);
    let fatorial = 1;
    for (let i = 1; i <= n; i++) {
        fatorial *= i;
    }
    document.getElementById('resultado7').innerText = 'Fatorial: ' + fatorial;
    console.log('Exercício 7 - Fatorial:', 'Fatorial: ' + fatorial);
}

function exercicio8() {
    const inicio = parseInt(document.getElementById('num8a').value);
    const fim = parseInt(document.getElementById('num8b').value);
    let resultado = '';
    for (let i = inicio; i <= fim; i++) {
        if (i % 2 !== 0) {
            resultado += i + ' ';
        }
    }
    document.getElementById('resultado8').innerText = resultado;
    console.log('Exercício 8 - Números ímpares em intervalo:', resultado);
}

function exercicio9() {
    const nums = [
        parseFloat(document.getElementById('num9a').value),
        parseFloat(document.getElementById('num9b').value),
        parseFloat(document.getElementById('num9c').value),
        parseFloat(document.getElementById('num9d').value),
        parseFloat(document.getElementById('num9e').value)
    ];
    let maior = nums[0];
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > maior) {
            maior = nums[i];
        }
    }
    document.getElementById('resultado9').innerText = 'Maior: ' + maior;
    console.log('Exercício 9 - Maior número:', 'Maior: ' + maior);
}

function exercicio10() {
    const n = parseInt(document.getElementById('num10').value);
    let a = 0, b = 1, resultado = '0 ';
    for (let i = 1; i < n; i++) {
        resultado += b + ' ';
        let temp = b;
        b = a + b;
        a = temp;
    }
    document.getElementById('resultado10').innerText = resultado;
    console.log('Exercício 10 - Sequência de Fibonacci:', resultado);
}