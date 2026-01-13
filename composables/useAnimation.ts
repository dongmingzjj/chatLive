/**
 * 动画管理 Composable
 * 用于避免页面切换时动画重复加载
 */

export const useAnimation = () => {
  const isAnimating = ref(false)
  const animationQueue = ref<(() => void)[]>([])

  /**
   * 添加动画到队列
   */
  const queueAnimation = (animationFn: () => void) => {
    animationQueue.value.push(animationFn)
    processQueue()
  }

  /**
   * 处理动画队列
   */
  const processQueue = async () => {
    if (isAnimating.value || animationQueue.value.length === 0) {
      return
    }

    isAnimating.value = true
    const animationFn = animationQueue.value.shift()

    if (animationFn) {
      try {
        await new Promise<void>((resolve) => {
          animationFn()
          // 等待动画完成（假设动画时长最多1秒）
          setTimeout(resolve, 1000)
        })
      } catch (error) {
        console.error('动画执行失败:', error)
      }
    }

    isAnimating.value = false
    processQueue()
  }

  /**
   * 重置动画状态
   */
  const resetAnimation = () => {
    animationQueue.value = []
    isAnimating.value = false
  }

  /**
   * 延迟执行动画
   */
  const delayAnimation = (callback: () => void, delay: number = 0) => {
    setTimeout(() => {
      queueAnimation(callback)
    }, delay)
  }

  /**
   * 批量执行动画
   */
  const batchAnimate = (animations: Array<{ fn: () => void; delay?: number }>) => {
    animations.forEach(({ fn, delay = 0 }) => {
      delayAnimation(fn, delay)
    })
  }

  return {
    isAnimating,
    queueAnimation,
    resetAnimation,
    delayAnimation,
    batchAnimate
  }
}

/**
 * 页面动画 Hook
 * 确保页面切换时动画只执行一次
 */
export const usePageAnimation = () => {
  const hasAnimated = ref(false)
  const { queueAnimation } = useAnimation()

  /**
   * 执行页面动画
   */
  const animatePage = (elements?: HTMLElement[]) => {
    if (hasAnimated.value) return

    hasAnimated.value = true

    queueAnimation(() => {
      if (elements) {
        elements.forEach((el, index) => {
          el.style.animationDelay = `${index * 0.1}s`
        })
      }
    })
  }

  /**
   * 重置页面动画状态
   */
  const resetPageAnimation = () => {
    hasAnimated.value = false
  }

  /**
   * 在路由切换时重置动画
   */
  watch(() => useRouter().currentRoute.value.path, () => {
    resetPageAnimation()
  })

  return {
    hasAnimated,
    animatePage,
    resetPageAnimation
  }
}