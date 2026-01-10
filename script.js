
const input = document.getElementById("search-input");
const btn = document.getElementById('search-btn');

function findPokemon(){
    const pokemonName = input.value.toLowerCase().trim();
    if (!pokemonName) return;
    //this line stops function if user searches empty input so then user has to write a name and search again

    const pokemonInfo = document.getElementById('pokemon-info');
    pokemonInfo.innerHTML = `<p>Loading...</p>`;   //this shows while fetch does its work

    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
    .then((response)=>{
        if(!response.ok){
           throw new Error('Pokemon not found');
           
        }
         return response.json();
    })
    .then((info)=>{
        console.log(info);
        displayPokemon(info);
    })
    .catch((err) => {
        console.error('Error:', err);  //this line is only for developers. It logs the error to the browser console.
        displayError(err.message);   //err.message = custom message inside error object thrown in .then()
                                     // err.message goes to displayError function's parameter message.
    });
    //the .then() and .catch() handle success and error and in last line of both is a function to display pokemon info and error that is defined later
}
 
function displayPokemon(pokemon){
    const info = document.getElementById('pokemon-info');
    const imgsrc = pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;
    const normalAbilities = pokemon.abilities.filter(a => !a.is_hidden).map(a => a.ability.name).join(", ");
    const hiddenAbility = pokemon.abilities.find(a => a.is_hidden)?.ability.name || "None";

    info.innerHTML = `<div class='pokemon-name'><h2>${pokemon.name}</h2></div>
                      <div class='pokemon-img'><img src='${imgsrc}' alt='${pokemon.name}'></div>
                      <div class='pokemon-details'>
                        <p><strong>Type:</strong>
                           ${pokemon.types.map(type =>`<span class="type">${type.type.name}</span>`).join('')}</p>
                        <div class="abilities">
                            <strong>Abilities:</strong>
                            <span class="normal-abilities">${normalAbilities}</span>
                        </div>
                        <div class="hidden-ability">
                            <strong>Hidden Ability:</strong>
                            <span style="color: black;">${hiddenAbility}</span>
                        </div>
                        <p><strong>Height: </strong>${pokemon.height / 10}m</p>
                        <p><strong>Weight: </strong>${pokemon.weight / 10}kg</p>
                      </div> `
}

function displayError(message) {
    const info = document.getElementById('pokemon-info');
    info.innerHTML = `<p class="error">${message}</p>`;
}

btn.addEventListener('click', findPokemon);

