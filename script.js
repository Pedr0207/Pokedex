const pokemon_image = document.getElementById('pokemon_image')
const pokemon_number = document.getElementById('pokemon_number')
const pokemon_name = document.getElementById('pokemon_name')

const input_search = document.getElementById('input_search')
const btn_search = document.getElementById('btn-search')

const btn_prev = document.getElementById('btn-prev')
const btn_next = document.getElementById('btn_next')

let searchpokemon = 1




function renderpokemon(pokemon) {
    fetch (`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
    .then((res) => res.json())
    .then((data) => {
    console.log(data.sprites.versions['generation-v']['black-white']['animated']['front_default'])
    pokemon_name.innerText = data.name // mudar nome da sua web index
    pokemon_number.innerText = data.id
    pokemon_image.src = data.sprites.versions['generation-v']['black-white']['animated']['front_default']
        searchpokemon = data.id
    })

}
btn_search.addEventListener('click', function (e) {
    e.preventDefault()
    renderpokemon( input_search.value)
})


btn_next.addEventListener('click', () => {
    searchpokemon++
    renderpokemon(searchpokemon)
})

btn_prev.addEventListener('click', () => {
    if (searchpokemon > 1){
    searchpokemon--
    renderpokemon(searchpokemon)
     }
})

renderpokemon(25)
