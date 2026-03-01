// 2. Implementa una interfaz, para buscar y mostrar un Pokémon por su nombre

document.getElementById("searchBtn").addEventListener("click", async () => {
  const input = document.getElementById("characterId");
  const idName = input.value.toLowerCase().trim();

  const card = document.getElementById("characterCard");

  if (!idName)
    return alert("Ingresa un nombre correcto de busqueda para elpersonaje");

  try {
    // get pokemon
    const respPokemon = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${idName}`,
    );
    if (!respPokemon.ok) throw new Error("Pokemon no encontrado");
    const dataPokemon = await respPokemon.json();

    // get color Pokemon
    const respColorPokemon = await fetch(
      `https://pokeapi.co/api/v2/pokemon-species/${idName}`,
    );
    const dataColorP = await respColorPokemon.json();
    const { name } = dataColorP.color;
    console.log(name);

    // style
    card.style.borderColor = name;
    const style = `width: 30vw; border-radius: 10px; border: 2px solid ${name}`;

    card.innerHTML = `
       <h2 style="text-align: center">${dataPokemon.name.toUpperCase()}</h2>
        <img style="${style}" src="${dataPokemon.sprites.front_default}" alt="${dataPokemon.name}">
        <p><strong>Altura:</strong> ${dataPokemon.height}</p>
        <p><strong>Peso:</strong> ${dataPokemon.weight}</p>
        <p><strong>Tipo:</strong> ${dataPokemon.types[0].type.name}</p>
        <p style="display: inLine"><strong>Hability:</strong> ${dataPokemon.abilities.map((item) => item.ability.name).join(", ")}</p>
    `;

    // reset input
    input.value = "";

    console.log(input.value);
    card.style.display = "block";
  } catch (error) {
    card.innerHTML = "<p>No se encontró el pokemon</p>";
    card.style.display = "block";
  }
});
