<script setup lang="ts">
interface Props {
  delay?: number
  animationClass?: string
  once?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  delay: 0,
  animationClass: 'animate-fade-in-up',
  once: true
})

const elementRef = ref<HTMLElement>()
const hasAnimated = ref(false)

const animate = () => {
  if (props.once && hasAnimated.value) return

  hasAnimated.value = true

  if (elementRef.value) {
    elementRef.value.style.animationDelay = `${props.delay}ms`
    elementRef.value.classList.add(props.animationClass)
  }
}

onMounted(() => {
  // 使用 requestAnimationFrame 确保在下一帧执行
  requestAnimationFrame(() => {
    setTimeout(animate, 50)
  })
})

// 监听路由变化，重置动画状态
watch(() => useRouter().currentRoute.value.path, () => {
  if (!props.once) {
    hasAnimated.value = false
  }
})
</script>

<template>
  <div ref="elementRef" class="animate-once">
    <slot />
  </div>
</template>

<style scoped>
.animate-once {
  opacity: 0;
}
</style>