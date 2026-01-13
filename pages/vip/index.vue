<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <!-- Header -->
      <AnimateOnMount>
        <div class="text-center mb-12">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            会员中心
          </h1>
          <p class="text-gray-600 dark:text-gray-400 text-lg">
            解锁更多特权，享受专属服务
          </p>
        </div>
      </AnimateOnMount>

      <!-- Current Plan -->
      <AnimateOnMount :delay="100">
        <div class="bg-gradient-to-r from-primary to-primary-dark p-8 rounded-3xl shadow-soft-lg mb-12">
          <div class="flex flex-col md:flex-row items-center justify-between">
            <div class="text-white mb-6 md:mb-0">
              <h2 class="text-2xl font-bold mb-2">当前会员状态</h2>
              <p class="text-primary-light">
                {{ isLoggedIn ? membershipLevelLabel : '未登录' }}
              </p>
              <p v-if="!isLoggedIn" class="text-sm text-primary-light mt-1">
                登录后可查看您的会员状态
              </p>
            </div>
            <button
              v-if="!isLoggedIn"
              @click="navigateTo('/login')"
              class="btn-secondary bg-white text-primary hover:bg-gray-100 px-8 py-4"
            >
              立即登录
            </button>
            <button
              v-else-if="!isVip"
              class="btn-secondary bg-white text-primary hover:bg-gray-100 px-8 py-4"
            >
              立即升级
            </button>
            <button
              v-else
              class="btn-secondary bg-white text-primary hover:bg-gray-100 px-8 py-4"
            >
              续费会员
            </button>
          </div>
        </div>
      </AnimateOnMount>

      <!-- Plans -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <!-- Free Plan -->
        <AnimateOnMount :delay="200">
          <div class="card-base p-8">
            <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">免费版</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">适合轻度使用</p>
            <div class="mb-6">
              <span class="text-4xl font-bold text-gray-800 dark:text-white">¥0</span>
              <span class="text-gray-500 dark:text-gray-400">/月</span>
            </div>
            <ul class="space-y-3 mb-8">
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                每日 10 次匹配
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                基础聊天功能
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                发布需求
              </li>
              <li class="flex items-center text-gray-400 dark:text-gray-600">
                <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
                优先展示
              </li>
            </ul>
            <button class="w-full btn-secondary">当前套餐</button>
          </div>
        </AnimateOnMount>

        <!-- Pro Plan -->
        <AnimateOnMount :delay="300">
          <div class="card-base p-8 border-2 border-primary transform scale-105 relative">
            <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span class="bg-gradient-to-r from-primary to-primary-dark text-white px-6 py-2 rounded-full text-sm font-bold">
                最受欢迎
              </span>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">专业版</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">适合重度用户</p>
            <div class="mb-6">
              <span class="text-4xl font-bold text-primary">¥29</span>
              <span class="text-gray-500 dark:text-gray-400">/月</span>
            </div>
            <ul class="space-y-3 mb-8">
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                无限次匹配
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                高级聊天功能
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                需求优先展示
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                VIP 专属标识
              </li>
            </ul>
            <button class="w-full btn-primary">立即订阅</button>
          </div>
        </AnimateOnMount>

        <!-- Enterprise Plan -->
        <AnimateOnMount :delay="400">
          <div class="card-base p-8">
            <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">企业版</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">适合团队使用</p>
            <div class="mb-6">
              <span class="text-4xl font-bold text-gray-800 dark:text-white">¥99</span>
              <span class="text-gray-500 dark:text-gray-400">/月</span>
            </div>
            <ul class="space-y-3 mb-8">
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                专业版所有功能
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                团队协作功能
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                专属客服支持
              </li>
              <li class="flex items-center text-gray-600 dark:text-gray-400">
                <svg class="w-5 h-5 text-success mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                API 接口访问
              </li>
            </ul>
            <button class="w-full btn-secondary">联系销售</button>
          </div>
        </AnimateOnMount>
      </div>

      <!-- FAQ -->
      <AnimateOnMount :delay="500">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-8 text-center">
            常见问题
          </h2>
          <div class="space-y-4">
            <div class="bg-white dark:bg-dark-secondary p-6 rounded-3xl shadow-soft">
              <h3 class="font-semibold text-gray-800 dark:text-white mb-2">如何升级会员？</h3>
              <p class="text-gray-600 dark:text-gray-400">
                点击"立即订阅"按钮，选择适合您的套餐，完成支付后即可立即生效。
              </p>
            </div>
            <div class="bg-white dark:bg-dark-secondary p-6 rounded-3xl shadow-soft">
              <h3 class="font-semibold text-gray-800 dark:text-white mb-2">会员可以随时取消吗？</h3>
              <p class="text-gray-600 dark:text-gray-400">
                可以，您可以在会员中心随时取消订阅，当前计费周期结束后将不再续费。
              </p>
            </div>
            <div class="bg-white dark:bg-dark-secondary p-6 rounded-3xl shadow-soft">
              <h3 class="font-semibold text-gray-800 dark:text-white mb-2">支持哪些支付方式？</h3>
              <p class="text-gray-600 dark:text-gray-400">
                我们支持微信支付、支付宝、银行卡等多种支付方式。
              </p>
            </div>
          </div>
        </div>
      </AnimateOnMount>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
const { isLoggedIn, isVip, membershipLevelLabel } = useAuth()

useHead({
  title: '会员中心 - ChatLive'
})
</script>