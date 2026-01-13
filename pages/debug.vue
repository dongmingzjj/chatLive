<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <AnimateOnMount>
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              调试面板
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              开发调试工具，用于快速测试用户状态和会员功能
            </p>
          </div>
        </AnimateOnMount>

        <!-- User Status -->
        <AnimateOnMount :delay="100">
          <div class="card-base p-6 mb-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">当前用户状态</h2>
            <div v-if="user" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-gray-50 dark:bg-dark-tertiary p-4 rounded-xl">
                  <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">用户ID</div>
                  <div class="font-mono text-gray-800 dark:text-white">{{ user.id }}</div>
                </div>
                <div class="bg-gray-50 dark:bg-dark-tertiary p-4 rounded-xl">
                  <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">用户名</div>
                  <div class="font-medium text-gray-800 dark:text-white">{{ user.username }}</div>
                </div>
                <div class="bg-gray-50 dark:bg-dark-tertiary p-4 rounded-xl">
                  <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">昵称</div>
                  <div class="font-medium text-gray-800 dark:text-white">{{ user.nickname }}</div>
                </div>
                <div class="bg-gray-50 dark:bg-dark-tertiary p-4 rounded-xl">
                  <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">手机号</div>
                  <div class="font-mono text-gray-800 dark:text-white">{{ user.phone }}</div>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="bg-primary/10 p-4 rounded-xl text-center">
                  <div class="text-sm text-primary mb-1">会员等级</div>
                  <div class="text-lg font-bold text-primary">
                    {{ membershipLevelLabel }}
                  </div>
                </div>
                <div class="bg-success/10 p-4 rounded-xl text-center">
                  <div class="text-sm text-success mb-1">会员状态</div>
                  <div class="text-lg font-bold text-success">
                    {{ user.membership.status === 'active' ? '已激活' : '已过期' }}
                  </div>
                </div>
                <div class="bg-gray-100 dark:bg-dark-tertiary p-4 rounded-xl text-center">
                  <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">实名认证</div>
                  <div class="text-lg font-bold" :class="user.verification.isVerified ? 'text-success' : 'text-gray-500'">
                    {{ user.verification.isVerified ? '已认证' : '未认证' }}
                  </div>
                </div>
              </div>

              <div class="bg-gray-50 dark:bg-dark-tertiary p-4 rounded-xl">
                <div class="text-sm text-gray-500 dark:text-gray-400 mb-1">会员有效期</div>
                <div class="font-medium text-gray-800 dark:text-white">
                  {{ formatDate(user.membership.startDate) }} 至 {{ formatDate(user.membership.endDate) }}
                </div>
              </div>
            </div>
            <div v-else class="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>用户未登录</p>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Debug Actions -->
        <AnimateOnMount :delay="200">
          <div class="card-base p-6 mb-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">调试操作</h2>

            <!-- Login -->
            <div v-if="!user" class="mb-6">
              <h3 class="font-semibold text-gray-800 dark:text-white mb-3">快速登录</h3>
              <button
                @click="quickLogin"
                class="btn-primary px-6 py-3"
              >
                一键登录（模拟用户）
              </button>
            </div>

            <!-- Membership Level -->
            <div v-if="user" class="mb-6">
              <h3 class="font-semibold text-gray-800 dark:text-white mb-3">切换会员等级</h3>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  @click="switchLevel('free')"
                  :class="[
                    'px-4 py-3 rounded-xl font-medium transition-all duration-300',
                    user.membership.level === 'free'
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white ring-2 ring-gray-400'
                      : 'bg-gray-100 dark:bg-dark-tertiary text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                  ]"
                >
                  免费版
                </button>
                <button
                  @click="switchLevel('pro')"
                  :class="[
                    'px-4 py-3 rounded-xl font-medium transition-all duration-300',
                    user.membership.level === 'pro'
                      ? 'bg-primary text-white ring-2 ring-primary-dark'
                      : 'bg-primary/10 text-primary hover:bg-primary/20'
                  ]"
                >
                  专业版
                </button>
                <button
                  @click="switchLevel('enterprise')"
                  :class="[
                    'px-4 py-3 rounded-xl font-medium transition-all duration-300',
                    user.membership.level === 'enterprise'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white ring-2 ring-purple-600'
                      : 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/40'
                  ]"
                >
                  企业版
                </button>
              </div>
            </div>

            <!-- Verification -->
            <div v-if="user" class="mb-6">
              <h3 class="font-semibold text-gray-800 dark:text-white mb-3">实名认证</h3>
              <div class="flex gap-4">
                <button
                  @click="handleToggleVerification(false)"
                  :class="[
                    'px-4 py-3 rounded-xl font-medium transition-all duration-300',
                    !user.verification.isVerified
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white ring-2 ring-gray-400'
                      : 'bg-gray-100 dark:bg-dark-tertiary text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                  ]"
                >
                  未认证
                </button>
                <button
                  @click="handleToggleVerification(true)"
                  :class="[
                    'px-4 py-3 rounded-xl font-medium transition-all duration-300',
                    user.verification.isVerified
                      ? 'bg-success text-white ring-2 ring-success/50'
                      : 'bg-success/10 text-success hover:bg-success/20'
                  ]"
                >
                  已认证
                </button>
              </div>
            </div>

            <!-- Logout -->
            <div v-if="user">
              <h3 class="font-semibold text-gray-800 dark:text-white mb-3">账户操作</h3>
              <button
                @click="handleLogout"
                class="btn-secondary px-6 py-3 text-error hover:bg-error/10"
              >
                退出登录
              </button>
            </div>
          </div>
        </AnimateOnMount>

        <!-- User Data Display -->
        <AnimateOnMount :delay="300">
          <div v-if="user" class="card-base p-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">用户数据（JSON）</h2>
            <pre class="bg-gray-50 dark:bg-dark-tertiary p-4 rounded-xl overflow-x-auto text-sm"><code>{{ JSON.stringify(user, null, 2) }}</code></pre>
          </div>
        </AnimateOnMount>
      </div>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import type { MembershipLevel } from '~/types/user'

// 只在开发环境允许访问调试页面
definePageMeta({
  middleware: () => {
    if (process.env.NODE_ENV !== 'development') {
      return navigateTo('/')
    }
  }
})

const { user, isLoggedIn, switchMembershipLevel, toggleVerification, logout, membershipLevelLabel } = useAuth()
const router = useRouter()

// 格式化日期
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

// 快速登录
const quickLogin = async () => {
  try {
    // 使用 useAuth 的 login 方法
    const loginData = {
      phone: '13800138000',
      code: '123456'
    }

    await login(loginData)
    alert('登录成功！')
    await router.push('/debug')
  } catch (error) {
    console.error('登录失败:', error)
    alert('登录失败')
  }
}

// 切换会员等级
const switchLevel = (level: MembershipLevel) => {
  switchMembershipLevel(level)
  alert(`已切换到${membershipLevelLabel.value}`)
}

// 切换认证状态
const handleToggleVerification = (isVerified: boolean) => {
  toggleVerification(isVerified)
  alert(`已${isVerified ? '开启' : '关闭'}实名认证`)
}

// 退出登录
const handleLogout = async () => {
  if (confirm('确定要退出登录吗？这将清空所有本地存储数据。')) {
    try {
      await logout()
      alert('已退出登录')
      await router.push('/')
    } catch (error) {
      console.error('退出登录失败:', error)
      alert('退出登录失败')
    }
  }
}

useHead({
  title: '调试面板 - ChatLive'
})
</script>