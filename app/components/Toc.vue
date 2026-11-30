<script lang="ts" setup>
import type { PageCollectionItemBase } from '@nuxt/content'

const props = defineProps<{ value?: PageCollectionItemBase['body']['toc'] }>()

const isShow = !(
  props.value?.links.length === 0 || props.value?.links[0]?.id === 'footnote-label'
)

function scrollToHeading(id: string) {
  document.getElementById(id)?.scrollIntoView()
}
</script>

<template>
  <aside v-if="isShow" class="not-prose xl:(fixed top-0 bottom-0 left-0 pt-16 mt-28 pl-12 w-xs)">
    <nav id="toc">
      <h2 class="text-sm text-neutral-700 dark:text-neutral-300 font-medium mb-3">目录</h2>
      <ul class="text-sm text-neutral-700 border-neutral-200 dark:(text-neutral-300 border-neutral-700) border-l space-y-2">
        <li
          v-for="link in value?.links"
          :key="link.id"
          class="pl-3 -ml-px border-l border-transparent hover:border-neutral-400 dark:hover:border-neutral-300 transition-colors"
        >
          <a :href="`#${link.id}`" class="block py-1 hover:text-neutral-900 dark:hover:text-white transition-colors" @click.prevent="scrollToHeading(link.id)">{{ link.text }}</a>
        </li>
      </ul>
    </nav>
  </aside>
</template>
