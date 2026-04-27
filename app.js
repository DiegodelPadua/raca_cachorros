'use strict'

async function getUrlFotos(raca){
    let url = ''

    if (raca.includes(' ')) {
        const [racaPrincipal, subRaca] = raca.split(' ')
        url = `https://dog.ceo/api/breed/${racaPrincipal}/${subRaca}/images`
    } else {
        url = `https://dog.ceo/api/breed/${raca}/images`
    }

    const response = await fetch(url)
    const data = await response.json()

    if (data.status === 'error') {
        return null
    }

    return data.message
}

function criarFoto(urlFoto){
    const foto = document.createElement('img')
    foto.src = urlFoto
    foto.className = 'foto'
    return foto    
}

async function preencherGaleria(){
    const galeria = document.getElementById('conteiner-galeria')

    const raca = document.getElementById('raca')
                .value
                .toLowerCase()
                .trim()

    const urlFotos = await getUrlFotos(raca) 

    if (!urlFotos) {
        alert('❌ Raça não encontrada! Tente outra.')
        galeria.innerHTML = ''
        return
    }

    const fotos = urlFotos.map(criarFoto)

    galeria.replaceChildren(...fotos)
}

async function carregarRacas(){
    const url = 'https://dog.ceo/api/breeds/list/all'

    const response = await fetch(url)
    const data = await response.json()

    const listaRacas = document.getElementById('lista-racas')

    const racas = Object.keys(data.message)

    const options = racas.map((raca) => {
        const option = document.createElement('option')
        option.value = raca
        return option
    })

    listaRacas.replaceChildren(...options)
}

carregarRacas()


const botao = document.getElementById('buscar')
// clique no botão
botao.addEventListener('click', preencherGaleria)
// pressionar ENTER no input
document.getElementById('raca')
    .addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            botao.click()
        }
    })




