<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <AnimateOnMount>
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              设置
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              管理您的账户和偏好设置
            </p>
          </div>
        </AnimateOnMount>

        <!-- Profile Section -->
        <AnimateOnMount :delay="100">
          <div class="card-base p-8 mb-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-6">个人资料</h2>
            <div class="flex items-center mb-6">
              <div class="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-3xl mr-6">
                👤
              </div>
              <div>
                <button class="btn-secondary px-6 py-2">
                  更换头像
                </button>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  支持 JPG、PNG 格式，最大 2MB
                </p>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  用户名
                </label>
                <input type="text" value="张三" class="input-base" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  邮箱
                </label>
                <input type="email" value="zhangsan@example.com" class="input-base" />
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  个人简介
                </label>
                <textarea
                  rows="3"
                  class="input-base resize-none"
                  placeholder="介绍一下自己..."
                >热爱编程，喜欢学习新技术</textarea>
              </div>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Notification Settings -->
        <AnimateOnMount :delay="200">
          <div class="card-base p-8 mb-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-6">通知设置</h2>
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-white">消息通知</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">接收新消息时通知</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked class="sr-only peer" />
                  <div class="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-white">邮件通知</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">接收重要更新的邮件通知</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" class="sr-only peer" />
                  <div class="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-white">声音提醒</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">收到消息时播放提示音</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked class="sr-only peer" />
                  <div class="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Appearance Settings -->
        <AnimateOnMount :delay="300">
          <div class="card-base p-8 mb-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-6">外观设置</h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  主题模式
                </label>
                <div class="flex space-x-4">
                  <button
                    class="flex-1 p-4 rounded-2xl border-2 border-primary bg-white dark:bg-dark-secondary transition-all duration-300"
                  >
                    <div class="flex items-center justify-center mb-2">
                      <svg class="w-6 h-6 text-yellow-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd" />
                      </svg>
                      <span class="font-medium text-gray-800 dark:text-white">日间</span>
                    </div>
                  </button>
                  <button
                    class="flex-1 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-primary transition-all duration-300"
                  >
                    <div class="flex items-center justify-center mb-2">
                      <svg class="w-6 h-6 text-gray-700 dark:text-gray-300 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                      </svg>
                      <span class="font-medium text-gray-800 dark:text-white">夜间</span>
                    </div>
                  </button>
                  <button
                    class="flex-1 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-primary transition-all duration-300"
                  >
                    <div class="flex items-center justify-center mb-2">
                      <svg class="w-6 h-6 text-gray-700 dark:text-gray-300 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd" />
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                      </svg>
                      <span class="font-medium text-gray-800 dark:text-white">自动</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Security Settings -->
        <AnimateOnMount :delay="400">
          <div class="card-base p-8 mb-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-6">安全设置</h2>
            <div class="space-y-4">
              <button class="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-dark-tertiary transition-all duration-300">
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-white">修改密码</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">定期更换密码以保护账户安全</p>
                </div>
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <button class="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-dark-tertiary transition-all duration-300">
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-white">两步验证</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">为账户添加额外的安全保护</p>
                </div>
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <button class="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-dark-tertiary transition-all duration-300">
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-white">登录设备管理</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">查看和管理已登录的设备</p>
                </div>
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Save Button -->
        <AnimateOnMount :delay="500">
          <div class="flex justify-end space-x-4">
            <button class="btn-secondary px-8 py-3">
              取消
            </button>
            <button class="btn-primary px-8 py-3">
              保存更改
            </button>
          </div>
        </AnimateOnMount>
      </div>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
// 添加认证中间件
definePageMeta({
  middleware: 'auth'
})

useHead({
  title: '设置 - ChatLive'
})
</script>