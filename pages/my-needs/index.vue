<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <!-- Header -->
      <AnimateOnMount>
        <div class="mb-8">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
            我的需求
          </h1>
          <p class="text-gray-600 dark:text-gray-400">
            管理您发布的需求和收到的响应
          </p>
        </div>
      </AnimateOnMount>

      <!-- 需求列表 -->
      <AnimateOnMount :delay="100">
        <div class="bg-white dark:bg-dark-secondary p-8 rounded-3xl shadow-soft">
          <div v-if="isLoading" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p class="mt-4 text-gray-600 dark:text-gray-400">加载中...</p>
          </div>

          <div v-else-if="myNeeds.length === 0" class="text-center py-12">
            <div class="text-6xl mb-4">📝</div>
            <h3 class="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              还没有发布需求
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              发布您的第一个需求，开始寻找志同道合的朋友
            </p>
            <NuxtLink
              to="/needs"
              class="inline-block px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-all duration-300"
            >
              去需求广场
            </NuxtLink>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="need in myNeeds"
              :key="need.id"
              class="p-6 bg-gray-50 dark:bg-dark-tertiary rounded-2xl hover:shadow-lg transition-all duration-300"
            >
              <div class="flex items-start justify-between mb-3">
                <div>
                  <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                    {{ need.title }}
                  </h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ need.category }} · {{ need.location.city }}
                  </p>
                </div>
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-xs font-medium',
                    need.status === 'active'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  ]"
                >
                  {{ need.status === 'active' ? '进行中' : '已关闭' }}
                </span>
              </div>
              <p class="text-gray-600 dark:text-gray-300 mb-4">
                {{ need.description }}
              </p>
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>👁️ {{ need.views }}</span>
                  <span>❤️ {{ need.likes }}</span>
                  <span>💬 {{ need.responses }}</span>
                </div>
                <div class="flex space-x-2">
                  <button
                    class="px-4 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    编辑
                  </button>
                  <button
                    class="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                  >
                    删除
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnMount>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
// 添加认证中间件
definePageMeta({
  middleware: 'auth'
})

const { user } = useAuth()
const isLoading = ref(true)
const myNeeds = ref<any[]>([])

// 模拟加载我的需求
onMounted(async () => {
  isLoading.value = true
  try {
    // TODO: 调用API获取我的需求
    // const response = await $fetch('/api/user/needs')

    // 模拟数据
    await new Promise(resolve => setTimeout(resolve, 1000))
    myNeeds.value = [
      {
        id: 1,
        title: '寻找前端开发学习伙伴',
        category: '技术交流',
        description: '正在学习Vue3和TypeScript，希望能找到一起学习的小伙伴，互相交流经验。',
        location: { city: '北京市' },
        status: 'active',
        views: 123,
        likes: 45,
        responses: 12
      }
    ]
  } catch (error) {
    console.error('加载需求失败:', error)
  } finally {
    isLoading.value = false
  }
})

useHead({
  title: '我的需求 - ChatLive'
})
</script>