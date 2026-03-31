const axios = require('axios');

const randomId = Math.floor(Math.random() * 100) + 1;

axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
  .then(response => {
    console.log("Pokemon Name:", response.data.name);
    console.log("Abilities:", response.data.abilities.map(a => a.ability.name));
  })
  .catch(error => {
    console.error("Error fetching data:", error);
  });