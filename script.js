
const result = document.querySelector('ul')

function calc() {
    const height = document.getElementById('height').value
    const weight = document.getElementById('weight').value

    const imc = weight / Math.pow(height / 100, 2)


    result.innerHTML = `
        <p>Seu IMC é ${imc.toFixed(2)}</p>
        <li>Abaixo de 18,5<i style="color: #2ecb43;">Abaixo do peso</i></li>
        <li>Entre 18,5 a 24,9 <i style="color: #2035cf;">Peso normal</i></li>
        <li>Entre 25 e 29,9<i style="color: #f9c53c;">Sobrepeso</i></li>
        <li>Entre 30 e 34,9<i style="color: #ff6b6b;">Obesidade Graul I</i></li>
        <li>Entre 35 a 39,9 <i style="color: #e10d0d;">Obesidade Graul II</i></li>
        <li>Acima de 40<i style="color: #ff0000;">Obesidade Graul III(Grave)</i></li>
    `
}