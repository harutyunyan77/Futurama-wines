<script setup lang="ts">
import type { Character } from "../api/api";

defineProps<{
  character: Character;
}>();
</script>

<template>
  <div class="bg-white p-4 rounded-2xl shadow hover:scale-105 transition">
    <img
      v-if="character.images?.main"
      :src="character.images.main"
      alt="Character image"
      class="w-full h-48 object-contain mb-4"
    />
    <h2 class="text-xl font-semibold">
      {{ character.name.first }} {{ character.name.last }}
    </h2>
    <p class="mt-2 text-gray-600">
      🍷 Favorite wine:
      <b>{{ character.favoriteWine?.wine }}</b>
    </p>
    <p class="text-sm italic text-gray-500">
      {{ character.favoriteWine?.location }}
    </p>
  </div>
</template>
