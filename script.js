let lista = [] // fica fora da função para acumular os valores

function enviarDados() {
    let campo = document.querySelector("#numero")
    let n = Number(campo.value)

    if (n < 1 || n > 100 || campo.value === "") {
        window.alert("Número inválido! Por favor, tente novamente!")
    } else {
        lista.push(n)

        let res = document.querySelector("#listagem")
        let novaOpcao = document.createElement("option")
        novaOpcao.text = `Você digitou o número ${n}`
        res.appendChild(novaOpcao) // adiciona no select
    }

    campo.value = "" // limpa o input
    campo.focus()    // volta o foco no input
}

function analisarDados() {
    let resultadoFinal = document.querySelector("#resultadoFinal")
    if (lista.length === 0) {
        window.alert("Adicione números antes de analisar!")
    } else {
        resultadoFinal.innerHTML = "" // limpa antes de mostrar
        let total = lista.length
        let maior = Math.max(...lista)
        let menor = Math.min(...lista)
        let totalValor = 0

        let p1 = document.createElement("p")
        p1.innerText = `Foram digitados ${total} números.`

        let p2 = document.createElement("p")
        p2.innerText = `O maior número é ${maior}`

        let p3 = document.createElement("p")
        p3.innerText = `O menor número é ${menor}`

        
        for (let index = 0; index < lista.length; index++) {
            totalValor += lista[index]
        }
        let p4 = document.createElement("p")
        p4.innerText = `O valor total é ${totalValor}`

        let media = totalValor / lista.length


        let p5 = document.createElement("p")
        p5.innerText = `A média total é ${media}`

        resultadoFinal.appendChild(p1)
        resultadoFinal.appendChild(p2)
        resultadoFinal.appendChild(p3)
        resultadoFinal.appendChild(p4)
        resultadoFinal.appendChild(p5)


    }
}