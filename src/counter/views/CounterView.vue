<script setup lang="ts">
    import { ref } from 'vue';
    const counter = ref(5);
</script>

<template>
    <h1>Counter Views: {{ counter }}</h1>
    <h2>no se un h2</h2>
    <button @click="counter++">+1</button>
</template>

