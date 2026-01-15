<template>
  <div class="card-base p-6 hover:-translate-y-2 cursor-pointer group">
    <!-- VIP Badge -->
    <div v-if="need.author.isVip" class="absolute top-4 right-4">
      <div class="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
        VIP
      </div>
    </div>

    <!-- Author Info -->
    <div class="flex items-center mb-4">
      <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-lg mr-3">
        {{ need.author.avatar }}
      </div>
      <div class="flex-1">
        <div class="flex items-center">
          <h3 class="font-semibold text-gray-800 dark:text-white mr-2">
            {{ need.author.name }}
          </h3>
          <svg v-if="need.author.isVip" class="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ need.createdAt }}</p>
      </div>
    </div>

    <!-- Title -->
    <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-primary transition-colors duration-300">
      {{ need.title }}
    </h2>

    <!-- Description -->
    <p class="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
      {{ need.description }}
    </p>

    <!-- Tags -->
    <div class="flex flex-wrap gap-2 mb-4">
      <span
        v-for="tag in need.tags"
        :key="tag"
        class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
      >
        {{ tag }}
      </span>
    </div>

    <!-- Category -->
    <div class="inline-block px-3 py-1 bg-gray-100 dark:bg-dark-tertiary text-gray-600 dark:text-gray-400 rounded-full text-sm mb-4">
      {{ need.category }}
    </div>

    <!-- Location -->
    <div v-if="need.location" class="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      {{ need.location.province }} {{ need.location.city }} {{ need.location.address }}
    </div>

    <!-- Actions -->
    <div class="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
      <div class="flex items-center space-x-4">
        <button class="flex items-center text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300">
          <svg class="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
          </svg>
          {{ need.stats.likes }}
        </button>
        <button class="flex items-center text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300" @click.stop>
          <svg class="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd" />
          </svg>
          {{ need.stats.comments }}
        </button>
      </div>
      <button class="text-primary hover:text-primary-dark font-medium transition-colors duration-300">
        查看详情 →
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Need } from '~/types/need'

const props = defineProps<{
  need: Need
}>()

const router = useRouter()

const handleClick = () => {
  router.push(`/needs/${props.need.id}`)
}
</script>