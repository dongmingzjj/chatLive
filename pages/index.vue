<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <!-- Hero Section -->
      <section class="text-center py-16 md:py-24">
        <AnimateOnMount>
          <h1 class="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
            让沟通更精准
          </h1>
        </AnimateOnMount>

        <AnimateOnMount :delay="100">
          <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
            智能匹配 · 会员专属 · 流畅体验
          </p>
        </AnimateOnMount>

        <AnimateOnMount :delay="200">
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              @click="handleGetStarted"
              class="px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              立即开始
            </button>
          </div>
        </AnimateOnMount>

        <!-- 用户欢迎信息 -->
        <AnimateOnMount v-if="isLoggedIn" :delay="300">
          <div class="mt-8 p-6 bg-white dark:bg-dark-secondary rounded-2xl shadow-lg max-w-md mx-auto">
            <div class="flex items-center justify-center space-x-3 mb-4">
              <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-xl">
                {{ user?.avatar }}
              </div>
              <div class="text-left">
                <p class="font-semibold text-gray-800 dark:text-white">
                  欢迎回来，{{ user?.nickname || user?.username }}！
                </p>
                <div class="flex items-center space-x-2 mt-1">
                  <span v-if="isVip" class="text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-0.5 rounded-full">
                    VIP会员
                  </span>
                  <span v-else class="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">
                    免费用户
                  </span>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnMount>
      </section>

      <!-- Features Section -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-8 py-16">
        <AnimateOnMount :delay="300">
          <div class="bg-white dark:bg-dark-secondary p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-3">智能匹配</h3>
            <p class="text-gray-600 dark:text-gray-300">基于 AI 算法，精准匹配最适合的聊天对象</p>
          </div>
        </AnimateOnMount>

        <AnimateOnMount :delay="400">
          <div class="bg-white dark:bg-dark-secondary p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-3">会员专属</h3>
            <p class="text-gray-600 dark:text-gray-300">会员享受更多权益，优先展示和高级功能</p>
          </div>
        </AnimateOnMount>

        <AnimateOnMount :delay="500">
          <div class="bg-white dark:bg-dark-secondary p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-3">流畅体验</h3>
            <p class="text-gray-600 dark:text-gray-300">极致优化的性能，丝滑流畅的交互体验</p>
          </div>
        </AnimateOnMount>
      </section>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
const { user, isLoggedIn, isVip } = useAuth()
const router = useRouter()

// 处理"立即开始"按钮点击
const handleGetStarted = () => {
  if (isLoggedIn.value) {
    // 已登录，跳转到需求广场
    router.push('/needs')
  } else {
    // 未登录，跳转到登录页
    router.push('/login')
  }
}

useHead({
  title: 'ChatLive - 首页'
})
</script>