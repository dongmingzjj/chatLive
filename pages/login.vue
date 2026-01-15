<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg flex items-center justify-center p-4 transition-colors duration-500">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <AnimateOnMount>
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-3xl shadow-lg mb-4">
            <span class="text-white font-bold text-4xl">C</span>
          </div>
          <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">欢迎回来</h1>
          <p class="text-gray-600 dark:text-gray-400">登录 ChatLive 开始聊天</p>
        </div>
      </AnimateOnMount>

      <!-- Login Form -->
      <AnimateOnMount :delay="100">
        <div class="bg-white dark:bg-dark-secondary p-8 rounded-3xl shadow-soft-lg">
          <form @submit.prevent="handleLogin" class="space-y-6">
            <!-- Phone Input -->
            <div>
              <label for="phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                手机号码
              </label>
              <input
                id="phone"
                v-model="form.phone"
                type="tel"
                placeholder="请输入手机号码"
                class="input-base"
                maxlength="11"
                required
              />
            </div>

            <!-- Verification Code -->
            <div>
              <label for="code" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                验证码
              </label>
              <div class="flex space-x-3">
                <input
                  id="code"
                  v-model="form.code"
                  type="text"
                  placeholder="请输入验证码"
                  class="input-base flex-1"
                  maxlength="6"
                  required
                />
                <button
                  type="button"
                  @click="sendCode"
                  :disabled="isSendingCode || countdown > 0"
                  class="px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-all duration-300 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
                >
                  <span v-if="countdown > 0">{{ countdown }}秒后重发</span>
                  <span v-else-if="isSendingCode">发送中...</span>
                  <span v-else>获取验证码</span>
                </button>
              </div>
            </div>

            <!-- Remember Me -->
            <div class="flex items-center">
              <label class="flex items-center cursor-pointer">
                <input
                  v-model="form.rememberMe"
                  type="checkbox"
                  class="w-4 h-4 text-primary bg-gray-100 dark:bg-dark-tertiary border-gray-300 dark:border-gray-600 rounded focus:ring-primary"
                />
                <span class="ml-2 text-sm text-gray-600 dark:text-gray-400">记住我</span>
              </label>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              class="w-full btn-primary py-4 text-lg"
              :disabled="isLoading"
            >
              <span v-if="isLoading">登录中...</span>
              <span v-else>登录</span>
            </button>
          </form>

          <!-- Register Link -->
          <p class="mt-6 text-center text-gray-600 dark:text-gray-400">
            还没有账号？
            <NuxtLink to="/register" class="text-primary hover:text-primary-dark font-medium transition-colors duration-300">
              立即注册
            </NuxtLink>
          </p>
        </div>
      </AnimateOnMount>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { LoginRequest } from '~/types/user'
import { toast } from '~/composables/useGlobalToast'

interface LoginForm {
  phone: string
  code: string
  rememberMe: boolean
}

const isLoading = ref(false)
const isSendingCode = ref(false)
const countdown = ref(0)

const { login, sendCode: sendVerificationCode } = useAuth()
const router = useRouter()

const form = ref<LoginForm>({
  phone: '',
  code: '',
  rememberMe: false
})

// 验证手机号
const validatePhone = (phone: string): boolean => {
  return /^1[3-9]\d{9}$/.test(phone)
}

// 验证表单
const validateForm = (): boolean => {
  if (!validatePhone(form.value.phone)) {
    toast.warning('请输入有效的手机号码')
    return false
  }
  if (!form.value.code || form.value.code.length !== 6) {
    toast.warning('请输入6位验证码')
    return false
  }
  return true
}

// 发送验证码
const sendCode = async () => {
  if (!validatePhone(form.value.phone)) {
    alert('请输入有效的手机号码')
    return
  }

  isSendingCode.value = true
  try {
    await sendVerificationCode(form.value.phone)

    // 开始倒计时
    countdown.value = 60
    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)

    toast.success('验证码已发送')
  } catch (error) {
    console.error('发送验证码失败:', error)
    toast.error('发送验证码失败，请重试')
  } finally {
    isSendingCode.value = false
  }
}

// 处理登录
const handleLogin = async () => {
  if (!validateForm()) return

  isLoading.value = true
  try {
    const loginData: LoginRequest = {
      phone: form.value.phone,
      code: form.value.code
    }

    await login(loginData)
    alert('登录成功！')
    await router.push('/')
  } catch (error) {
    console.error('登录失败:', error)
    alert('登录失败，请重试')
  } finally {
    isLoading.value = false
  }
}

useHead({
  title: '登录 - ChatLive'
})
</script>