import type { Toast, ToastType } from '~/components/Toast.vue'

let toastId = 0

/**
 * Toast 通知管理 Composable
 */
export const useToast = () => {
  const toasts = ref<Toast[]>([])

  /**
   * 添加 Toast
   */
  const addToast = (type: ToastType, message: string, title?: string, duration = 3000) => {
    const id = ++toastId

    const toast: Toast = {
      id,
      type,
      title,
      message,
      duration,
      progress: 100
    }

    toasts.value.push(toast)

    // 自动移除
    if (duration > 0) {
      const interval = 50
      const step = 100 / (duration / interval)
      const timer = setInterval(() => {
        toast.progress -= step
        if (toast.progress <= 0) {
          clearInterval(timer)
          removeToast(id)
        }
      }, interval)
    }

    return id
  }

  /**
   * 移除 Toast
   */
  const removeToast = (id: number) => {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  /**
   * 成功提示
   */
  const success = (message: string, title = '成功', duration = 3000) => {
    return addToast('success', message, title, duration)
  }

  /**
   * 错误提示
   */
  const error = (message: string, title = '错误', duration = 5000) => {
    return addToast('error', message, title, duration)
  }

  /**
   * 警告提示
   */
  const warning = (message: string, title = '警告', duration = 4000) => {
    return addToast('warning', message, title, duration)
  }

  /**
   * 信息提示
   */
  const info = (message: string, title = '提示', duration = 3000) => {
    return addToast('info', message, title, duration)
  }

  /**
   * 清空所有 Toast
   */
  const clear = () => {
    toasts.value = []
  }

  return {
    toasts,
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
    clear
  }
}

// 创建全局单例
let globalToast: ReturnType<typeof useToast> | null = null

/**
 * 获取全局 Toast 实例
 */
export const useGlobalToast = () => {
  if (!globalToast) {
    globalToast = useToast()
  }
  // 清除所有toast，避免页面刷新后显示历史toast
  globalToast.clear()
  return globalToast
}