<script setup lang="ts">
import { onMounted } from "vue";
import { useCharactersStore } from "./stores/useCharactersStore";
import CharacterCard from "./components/CharacterCard.vue";

const store = useCharactersStore();

onMounted(() => {
  store.loadCharacters();
});
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <h1 class="text-3xl font-bold text-center mb-6">
      🍷 Futurama Favorite Wines
    </h1>

    <input
      v-model="store.search"
      type="text"
      placeholder="🔍 Search character..."
      class="border px-4 py-2 rounded w-full max-w-md mx-auto block mb-6"
    />

    <div v-if="store.loading" class="text-center">Loading...</div>
    <div v-else-if="store.error" class="text-center text-red-500">
      {{ store.error }}
    </div>

    <div v-else class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <CharacterCard
        v-for="char in store.filteredCharacters"
        :key="char.id"
        :character="char"
      />
    </div>
  </div>
</template>
