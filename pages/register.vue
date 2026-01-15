<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg flex items-center justify-center p-4 transition-colors duration-500">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <AnimateOnMount>
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-3xl shadow-lg mb-4">
            <span class="text-white font-bold text-4xl">C</span>
          </div>
          <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">创建账号</h1>
          <p class="text-gray-600 dark:text-gray-400">加入 ChatLive 开始聊天</p>
        </div>
      </AnimateOnMount>

      <!-- Register Form -->
      <AnimateOnMount :delay="100">
        <div class="bg-white dark:bg-dark-secondary p-8 rounded-3xl shadow-soft-lg">
          <form @submit.prevent="handleRegister" class="space-y-6">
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

            <!-- Username Input -->
            <div>
              <label for="username" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                用户名
              </label>
              <input
                id="username"
                v-model="form.username"
                type="text"
                placeholder="2-20个字符，支持中英文、数字"
                class="input-base"
                maxlength="20"
                required
              />
            </div>

            <!-- Password Input -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                密码
              </label>
              <div class="relative">
                <input
                  id="password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="至少6位，包含字母和数字"
                  class="input-base pr-12"
                  required
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Confirm Password -->
            <div>
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                确认密码
              </label>
              <input
                id="confirmPassword"
                v-model="form.confirmPassword"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请再次输入密码"
                class="input-base"
                required
              />
            </div>

            <!-- Agreement -->
            <label class="flex items-start cursor-pointer">
              <input
                v-model="form.agreed"
                type="checkbox"
                class="w-4 h-4 mt-1 text-primary bg-gray-100 dark:bg-dark-tertiary border-gray-300 dark:border-gray-600 rounded focus:ring-primary"
                required
              />
              <span class="ml-2 text-sm text-gray-600 dark:text-gray-400">
                我已阅读并同意
                <a href="#" class="text-primary hover:text-primary-dark transition-colors">《用户协议》</a>
                和
                <a href="#" class="text-primary hover:text-primary-dark transition-colors">《隐私政策》</a>
              </span>
            </label>

            <!-- Submit Button -->
            <button
              type="submit"
              class="w-full btn-primary py-4 text-lg"
              :disabled="isLoading"
            >
              <span v-if="isLoading">注册中...</span>
              <span v-else>立即注册</span>
            </button>
          </form>

          <!-- Login Link -->
          <p class="mt-6 text-center text-gray-600 dark:text-gray-400">
            已有账号？
            <NuxtLink to="/login" class="text-primary hover:text-primary-dark font-medium transition-colors duration-300">
              立即登录
            </NuxtLink>
          </p>
        </div>
      </AnimateOnMount>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { RegisterRequest } from '~/types/user'
import { toast } from '~/composables/useGlobalToast'

interface RegisterForm {
  phone: string
  code: string
  username: string
  password: string
  confirmPassword: string
  agreed: boolean
}

const isLoading = ref(false)
const isSendingCode = ref(false)
const showPassword = ref(false)
const countdown = ref(0)

const { register, sendCode: sendVerificationCode } = useAuth()
const router = useRouter()

const form = ref<RegisterForm>({
  phone: '',
  code: '',
  username: '',
  password: '',
  confirmPassword: '',
  agreed: false
})

// 验证手机号
const validatePhone = (phone: string): boolean => {
  return /^1[3-9]\d{9}$/.test(phone)
}

// 验证用户名
const validateUsername = (username: string): boolean => {
  return /^[\u4e00-\u9fa5a-zA-Z0-9]{2,20}$/.test(username)
}

// 验证密码
const validatePassword = (password: string): boolean => {
  return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password)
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
  if (!validateUsername(form.value.username)) {
    toast.warning('用户名必须是2-20个字符，支持中英文、数字')
    return false
  }
  if (!validatePassword(form.value.password)) {
    toast.warning('密码至少6位，必须包含字母和数字')
    return false
  }
  if (form.value.password !== form.value.confirmPassword) {
    toast.warning('两次输入的密码不一致')
    return false
  }
  if (!form.value.agreed) {
    toast.warning('请阅读并同意用户协议和隐私政策')
    return false
  }
  return true
}

// 发送验证码
const sendCode = async () => {
  if (!validatePhone(form.value.phone)) {
    toast.warning('请输入有效的手机号码')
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

// 处理注册
const handleRegister = async () => {
  if (!validateForm()) return

  isLoading.value = true
  try {
    const registerData: RegisterRequest = {
      phone: form.value.phone,
      code: form.value.code,
      username: form.value.username
    }

    await register(registerData)
    toast.success('注册成功！')
    await router.push('/login')
  } catch (error) {
    console.error('注册失败:', error)
    toast.error('注册失败，请重试')
  } finally {
    isLoading.value = false
  }
}

useHead({
  title: '注册 - ChatLive'
})
</script>