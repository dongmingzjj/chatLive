import { useGlobalToast as useGlobalToastInternal } from './useToast'

/**
 * 全局 Toast 便捷函数
 */
export const toast = {
  success: (message: string, title?: string, duration?: number) => {
    const { success } = useGlobalToastInternal()
    return success(message, title, duration)
  },
  error: (message: string, title?: string, duration?: number) => {
    const { error } = useGlobalToastInternal()
    return error(message, title, duration)
  },
  warning: (message: string, title?: string, duration?: number) => {
    const { warning } = useGlobalToastInternal()
    return warning(message, title, duration)
  },
  info: (message: string, title?: string, duration?: number) => {
    const { info } = useGlobalToastInternal()
    return info(message, title, duration)
  }
}

/**
 * 替代 alert 的便捷函数
 */
export const showAlert = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info', title?: string) => {
  toast[type](message, title)
}