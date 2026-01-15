<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <AnimateOnMount>
          <div class="mb-8">
            <h1 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
              个人中心
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              管理您的个人信息和账户设置
            </p>
          </div>
        </AnimateOnMount>

        <!-- Profile Card -->
        <AnimateOnMount :delay="100">
          <div class="bg-white dark:bg-dark-secondary p-8 rounded-3xl shadow-soft-lg mb-8">
            <div class="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
              <div class="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-4xl shadow-lg">
                {{ user?.avatar }}
              </div>
              <div class="flex-1 text-center md:text-left">
                <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {{ user?.nickname || user?.username }}
                </h2>
                <p class="text-gray-600 dark:text-gray-400 mb-3">
                  {{ user?.phone }}
                </p>
                <div class="flex flex-wrap justify-center md:justify-start gap-2">
                  <span v-if="isVip" class="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-sm font-medium">
                    {{ membershipLevelLabel }}
                  </span>
                  <span v-else class="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-sm font-medium">
                    {{ membershipLevelLabel }}
                  </span>
                  <span v-if="isVerified" class="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-sm font-medium">
                    ✓ 已认证
                  </span>
                  <span v-else class="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-full text-sm font-medium">
                    未认证
                  </span>
                </div>
              </div>
              <button class="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-all duration-300">
                编辑资料
              </button>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Stats -->
        <AnimateOnMount :delay="200">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div class="bg-white dark:bg-dark-secondary p-6 rounded-2xl shadow-soft text-center">
              <div class="text-3xl font-bold text-primary mb-2">
                {{ user?.stats.followers }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">粉丝</div>
            </div>
            <div class="bg-white dark:bg-dark-secondary p-6 rounded-2xl shadow-soft text-center">
              <div class="text-3xl font-bold text-primary mb-2">
                {{ user?.stats.following }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">关注</div>
            </div>
            <div class="bg-white dark:bg-dark-secondary p-6 rounded-2xl shadow-soft text-center">
              <div class="text-3xl font-bold text-primary mb-2">
                {{ user?.stats.friends }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">好友</div>
            </div>
            <div class="bg-white dark:bg-dark-secondary p-6 rounded-2xl shadow-soft text-center">
              <div class="text-3xl font-bold text-primary mb-2">
                {{ user?.stats.needsPosted }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">需求</div>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Quick Actions -->
        <AnimateOnMount :delay="300">
          <div class="bg-white dark:bg-dark-secondary p-6 rounded-3xl shadow-soft">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">快捷操作</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <NuxtLink
                to="/my-needs"
                class="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-dark-tertiary rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <span class="text-2xl">📝</span>
                <span class="font-medium text-gray-800 dark:text-white">我的需求</span>
              </NuxtLink>
              <NuxtLink
                to="/settings"
                class="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-dark-tertiary rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <span class="text-2xl">⚙️</span>
                <span class="font-medium text-gray-800 dark:text-white">账户设置</span>
              </NuxtLink>
              <NuxtLink
                to="/vip"
                class="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-dark-tertiary rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <span class="text-2xl">⭐</span>
                <span class="font-medium text-gray-800 dark:text-white">会员中心</span>
              </NuxtLink>
              <button
                @click="handleLogout"
                class="flex items-center space-x-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors w-full"
              >
                <span class="text-2xl">🚪</span>
                <span class="font-medium text-red-600 dark:text-red-400">退出登录</span>
              </button>
            </div>
          </div>
        </AnimateOnMount>
      </div>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import { toast } from '~/composables/useGlobalToast'

// 添加认证中间件
definePageMeta({
  middleware: 'auth'
})

const { user, isVip, isVerified, membershipLevelLabel, logout } = useAuth()
const router = useRouter()

const handleLogout = async () => {
  if (confirm('确定要退出登录吗？')) {
    try {
      await logout()
      await router.push('/')
    } catch (error) {
      console.error('退出登录失败:', error)
      toast.error('退出登录失败')
    }
  }
}

useHead({
  title: '个人中心 - ChatLive'
})
</script>