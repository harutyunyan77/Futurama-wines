import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { fetchData, type Character } from "../api/api";

export const useCharactersStore = defineStore("characters", () => {
  const characters = ref<Character[]>([]);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);
  const search = ref<string>("");

  async function loadCharacters() {
    loading.value = true;
    error.value = null;
    try {
      characters.value = await fetchData();
    } catch (err) {
      error.value = (err as Error).message;
    } finally {
      loading.value = false;
    }
  }

  const filteredCharacters = computed(() => {
    return characters.value.filter((c) =>
      c.name?.first?.toLowerCase().includes(search.value.toLowerCase())
    );
  });

  return {
    characters,
    loading,
    error,
    search,
    loadCharacters,
    filteredCharacters,
  };
});
