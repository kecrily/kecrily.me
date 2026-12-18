<script lang="ts" setup>
const { data: posts } = await useAsyncData(
  'posts',
  () => queryCollection('posts').select('title', 'date', 'path').order('date', 'DESC').all()
)
</script>

<template>
  <div class="mt-4 space-y-2" role="list">
    <div v-for="post in posts" :key="post.path" class="flex" role="listitem">
      <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
      <hr>
      <NuxtTime
        :datetime="post.date"
        year="numeric"
        month="short"
        day="numeric"
        locale="en-US"
      />
    </div>
  </div>
</template>

<style>
hr {
  @apply border-(0 b-1 dotted #ccc) flex-(grow basis-4 shrink-0) mx-2 self-center;
}
</style>
