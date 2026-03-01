// 1. Utilizando fetch y asycn/await realizar las siguientes peticiones simples a la API de Pokémon https://pokeapi.co/docs/v2

// --------------------- A. Obtener detalles de un Pokémon por nombre -----------------------

const detallesPokemon = async (text = "") => {
  let name = text.toLowerCase().trim();
  try {
    if (!name) throw new Error("La funcion debe de llevar argumentos");

    // get pokemon
    const respPokemon = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name}`,
    );
    if (!respPokemon.ok) throw new Error("Pokemon no encontrado");
    const dataPokemon = await respPokemon.json();

    return {
      nombre: dataPokemon.name.toUpperCase(),
      url_Imagen: dataPokemon.sprites.front_default,
      Altura: dataPokemon.height,
      Peso: dataPokemon.weight,
      // Tipo: dataPokemon.types[0].type.name.dataPokemon.abilities
      //   .map((item) => item.ability.name)
      //   .join(", "),
    };
  } catch (error) {
    console.error(error);
  }
};

//  Validadción de la función detallesPokemon;
(async () => {
  const onePokemon = await detallesPokemon("charizard"); // -> Muestra en consola la data del pokemon
  // console.log(onePokemon);
})();
// Otras validacione

// --------------------   b. Obtener habilidades de un Pokémon específico --------------------------

const habilidadesPokemon = async (text = "") => {
  let name = text.toLowerCase().trim();
  try {
    if (!name) throw new Error("La funcion debe de llevar argumentos");

    // get pokemon
    const respPokemon = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name}`,
    );
    if (!respPokemon.ok) throw new Error("Pokemon no encontrado");
    const dataPokemon = await respPokemon.json();

    return {
      nombre: dataPokemon.name.toUpperCase(),
      Habilidad: dataPokemon.abilities
        .map((item) => item.ability.name)
        .join(", "),
    };
  } catch (error) {
    console.error(error);
  }
};

(async () => {
  const habilidadPokemon = await habilidadesPokemon("tirtouga"); // -> Muestra en consola la data de la habilidad del pokemon
  console.table(habilidadPokemon);
})();

// Todo -> Profe este ejercicio no entendia que se queria por eso no lo valide solo hice el llamado ---------- c. Obtener información sobre un tipo específico de Pokémon (por  ejemplo, agua) ---------------------

const obtenerPorTipo = async (tipo) => {
  const resp = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
  const data = await resp.json();

  return data.pokemon.map((p) => p.pokemon.name);
};

obtenerPorTipo("fire").then(console.table); // Todo profe el ejercicio esta propuesto solo con async y await pero no querria llamar una IIFE  como lo realice en la linea 63, ya que en lo personal en este caso then, es mucho mas corto y claro tambien.

//  ------------  d. Obtener una lista de los primeros 50 Pokémon ---------------------

const mostrarPokemones = async (limite = 50) => {
  console.log(limite);

  try {
    if (limite < 0 || limite > 50)
      throw new Error(
        "El numero que recibe la funcion como argumentto debe de estar entre el rango de  1 hasta 50",
      );

    console.log(typeof limite);
    if (!Number.isInteger(limite))
      throw new Error("lo que ingresaste debe de ser un numero");

    const respPokemon = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limite}`,
    );
    const data = await respPokemon.json();
    // console.log(data);

    const mostrarTodosPokemones = await Promise.all(
      data.results.map((pokemon) => detallesPokemon(pokemon.name)),
    );
    console.log(mostrarTodosPokemones);
  } catch (error) {
    console.error({ error, message: "Vuelve a intentarlo" });
  }
};

mostrarPokemones(50);
// mostrarPokemones(10);
// mostrarPokemones(51);
// mostrarPokemones();
