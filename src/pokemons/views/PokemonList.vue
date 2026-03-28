<script setup lang="ts">
    import pokemonApi from '../api/pokemonApi.ts';
    import type { PokemonListResponse } from '../interfaces/pokemons-list-response.ts';

    pokemonApi.get<PokemonListResponse>('/pokemon?limit=45')
        .then(res => console.log(res.data.results[0].name));
</script>

<template>
    <div>
        <h1>Pokemon List</h1>
    </div>
</template>

