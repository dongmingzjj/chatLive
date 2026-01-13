<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <!-- Header -->
      <AnimateOnMount>
        <div class="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
              需求广场
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              发现有趣的聊天需求，找到志同道合的朋友
            </p>
          </div>
          <button
            @click="handleCreateNeed"
            class="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            发布需求
          </button>
        </div>
      </AnimateOnMount>

      <!-- Filters -->
      <AnimateOnMount :delay="100">
        <div class="mb-8 bg-white dark:bg-dark-secondary p-6 rounded-3xl shadow-soft">
          <div class="flex flex-col lg:flex-row gap-4">
            <!-- Search -->
            <div class="flex-1">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="搜索需求..."
                class="input-base"
              />
            </div>

            <!-- Category Filter -->
            <select v-model="selectedCategory" class="input-base md:w-48">
              <option value="">所有分类</option>
              <option value="tech">技术交流</option>
              <option value="life">生活分享</option>
              <option value="study">学习互助</option>
              <option value="entertainment">娱乐休闲</option>
            </select>

            <!-- Sort -->
            <select v-model="sortBy" class="input-base md:w-48">
              <option value="latest">最新发布</option>
              <option value="popular">最受欢迎</option>
              <option value="vip">会员优先</option>
            </select>

            <!-- View Toggle -->
            <div class="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                @click="viewType = 'list'"
                :class="[
                  'px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2',
                  viewType === 'list'
                    ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                ]"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
                <span class="hidden sm:inline">列表</span>
              </button>
              <button
                @click="viewType = 'map'"
                :class="[
                  'px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2',
                  viewType === 'map'
                    ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                ]"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <span class="hidden sm:inline">地图</span>
              </button>
            </div>
          </div>
        </div>
      </AnimateOnMount>

      <!-- List View -->
      <div v-if="viewType === 'list'" class="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        <AnimateOnMount
          v-for="(need, index) in finalFilteredNeeds"
          :key="need.id"
          :delay="200 + index * 50"
          class="break-inside-avoid"
        >
          <NeedCard :need="need" />
        </AnimateOnMount>
      </div>

      <!-- Map View -->
      <div v-else class="animate-fade-in">
        <AnimateOnMount :delay="200">
          <NeedMap :needs="needs" :filtered-needs="finalFilteredNeeds" />
        </AnimateOnMount>
      </div>

      <!-- Load More -->
      <AnimateOnMount :delay="800">
        <div class="mt-12 text-center">
          <button
            @click="loadMore"
            class="btn-secondary px-8 py-4"
            :disabled="isLoading"
          >
            <span v-if="isLoading">加载中...</span>
            <span v-else>加载更多</span>
          </button>
        </div>
      </AnimateOnMount>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
const { isLoading, searchQuery, needs, filteredNeeds, loadMore } = useNeeds()
const { isLoggedIn, user, isVip } = useAuth()
const router = useRouter()

// 处理发布需求按钮点击
const handleCreateNeed = () => {
  if (!isLoggedIn.value) {
    // 未登录，跳转到登录页
    alert('请先登录')
    router.push('/login')
    return
  }

  // 检查会员权限（假设免费用户每天只能发布1个需求）
  // 这里只是示例，实际应该检查用户今天的发布数量
  if (user?.membership.level === 'free') {
    alert('免费用户每日只能发布1个需求，升级会员可发布更多')
    router.push('/vip')
    return
  }

  // 已登录且有权限，跳转到发布页面
  // router.push('/needs/create')
  alert('发布需求功能开发中...')
}

// 视图类型
const viewType = ref<'list' | 'map'>('list')

// 分类筛选
const selectedCategory = ref('')

// 排序方式
const sortBy = ref('latest')

// 分类筛选后的需求
const categoryFilteredNeeds = computed(() => {
  if (!selectedCategory.value) return filteredNeeds.value

  const categoryMap: Record<string, string> = {
    tech: '技术交流',
    life: '生活分享',
    study: '学习互助',
    entertainment: '娱乐休闲'
  }

  return filteredNeeds.value.filter(need =>
    need.category === categoryMap[selectedCategory.value]
  )
})

// 排序后的需求
const sortedNeeds = computed(() => {
  const needsToSort = [...categoryFilteredNeeds.value]

  switch (sortBy.value) {
    case 'latest':
      // 按创建时间排序（这里简化为按 ID 倒序）
      return needsToSort.sort((a, b) => b.id - a.id)
    case 'popular':
      // 按点赞数排序
      return needsToSort.sort((a, b) => b.likes - a.likes)
    case 'vip':
      // VIP 优先
      return needsToSort.sort((a, b) => {
        if (a.author.isVip && !b.author.isVip) return -1
        if (!a.author.isVip && b.author.isVip) return 1
        return b.id - a.id
      })
    default:
      return needsToSort
  }
})

// 覆盖 filteredNeeds 计算属性
const finalFilteredNeeds = computed(() => sortedNeeds.value)

useHead({
  title: '需求广场 - ChatLive'
})
</script>