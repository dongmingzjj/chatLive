<template>
  <div>
    <NuxtPage />
    <Toast :toasts="toasts" @remove="removeToast" />
  </div>
</template>

<script setup lang="ts">
import { useGlobalToast } from '~/composables/useToast'

// 使用 useHead 设置页面标题
useHead({
  htmlAttrs: {
    lang: 'zh-CN'
  }
})

// 获取全局 Toast 实例并解构
const { toasts, removeToast, clear } = useGlobalToast()

// 立即清除所有Toast，避免显示历史通知
clear()
</script>