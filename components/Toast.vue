<template>
  <Teleport to="body">
    <TransitionGroup
      tag="div"
      name="toast"
      class="fixed top-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="pointer-events-auto min-w-[300px] max-w-md"
        :class="toastClasses(toast)"
      >
        <!-- Icon -->
        <div class="flex-shrink-0 mr-4">
          <div
            class="w-8 h-8 rounded-full flex items-center justify-center"
            :class="iconBgClass(toast.type)"
          >
            <span class="text-lg">{{ iconMap[toast.type] }}</span>
          </div>
        </div>

        <!-- Content -->
        <div class="flex-1 min-w-0">
          <h4
            v-if="toast.title"
            class="font-semibold text-sm mb-1"
            :class="titleClass(toast.type)"
          >
            {{ toast.title }}
          </h4>
          <p
            class="text-sm break-words"
            :class="messageClass(toast.type)"
          >
            {{ toast.message }}
          </p>
        </div>

        <!-- Close Button -->
        <button
          @click="removeToast(toast.id)"
          class="flex-shrink-0 ml-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Progress Bar -->
        <div
          v-if="toast.duration > 0"
          class="absolute bottom-0 left-0 h-1 bg-current opacity-20 transition-all duration-100 ease-linear"
          :style="{ width: `${toast.progress}%` }"
        ></div>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<script setup lang="ts">
export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: number
  type: ToastType
  title?: string
  message: string
  duration: number
  progress: number
}

const props = defineProps<{
  toasts: Toast[]
}>()

const emit = defineEmits<{
  remove: [id: number]
}>()

const iconMap: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ'
}

const toastClasses = (toast: Toast) => {
  const base = 'relative bg-white dark:bg-dark-secondary rounded-2xl shadow-2xl p-4 flex items-start border-l-4'
  const typeClasses = {
    success: 'border-green-500',
    error: 'border-red-500',
    warning: 'border-yellow-500',
    info: 'border-blue-500'
  }
  return `${base} ${typeClasses[toast.type]}`
}

const iconBgClass = (type: ToastType) => {
  const classes = {
    success: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    error: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    warning: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
    info: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
  }
  return classes[type]
}

const titleClass = (type: ToastType) => {
  const classes = {
    success: 'text-green-800 dark:text-green-200',
    error: 'text-red-800 dark:text-red-200',
    warning: 'text-yellow-800 dark:text-yellow-200',
    info: 'text-blue-800 dark:text-blue-200'
  }
  return classes[type]
}

const messageClass = (type: ToastType) => {
  const classes = {
    success: 'text-gray-700 dark:text-gray-300',
    error: 'text-gray-700 dark:text-gray-300',
    warning: 'text-gray-700 dark:text-gray-300',
    info: 'text-gray-700 dark:text-gray-300'
  }
  return classes[type]
}

const removeToast = (id: number) => {
  emit('remove', id)
}
</script>

<style scoped>
.toast-enter-active {
  transition: all 0.3s ease-out;
}

.toast-leave-active {
  transition: all 0.3s ease-in;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.toast-move {
  transition: transform 0.3s ease;
}
</style>