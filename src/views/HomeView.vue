<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getPosts } from '@/api/posts'
import type { Post } from '@/api/types'

const posts = ref<Post[]>([])
const loading = ref(false)
const error = ref('')

async function loadPosts() {
  loading.value = true
  error.value = ''
  try {
    posts.value = (await getPosts()).slice(0, 10)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error al cargar los datos'
  } finally {
    loading.value = false
  }
}

onMounted(loadPosts)
</script>

<template>
  <main>
    <button :disabled="loading" @click="loadPosts">Recargar</button>

    <p v-if="loading">Cargando...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <ul v-else>
      <li v-for="post in posts" :key="post.id">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.error {
  color: red;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  border-bottom: 1px solid #ddd;
  padding: 0.5rem 0;
}
</style>
