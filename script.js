function sortear() {
    let minimo = document.getElementById('num').value;
    let maximo = document.getElementById('num2').value;
    
    minimo = parseInt(minimo);
    maximo = parseInt(maximo);
    
    if (isNaN(minimo) || isNaN(maximo)) {
        alert('Por favor, preencha ambos os números!');
        return;
    }

    if (minimo >= maximo) {
        alert('O número mínimo deve ser menor que o número máximo!');
        return;
    }
    
    let resultado = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
    
    document.getElementById('resultado').innerHTML = `🎲 Número sorteado: ${resultado}`;
}