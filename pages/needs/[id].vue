<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <AnimateOnMount v-if="need" class="max-w-5xl mx-auto">
        <!-- Back Button -->
        <button
          @click="handleBack"
          class="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 mb-6 transition-colors duration-300"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          返回需求广场
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Left Column - Need Detail -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Need Card -->
            <div class="card-base p-6 md:p-8">
              <!-- Header -->
              <div class="flex items-start justify-between mb-6">
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-3">
                    <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      {{ need.category }}
                    </span>
                    <span v-if="need.isPinned" class="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-sm font-medium">
                      置顶
                    </span>
                  </div>
                  <h1 class="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
                    {{ need.title }}
                  </h1>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    发布于 {{ need.createdAt }}
                  </p>
                </div>
              </div>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-6">
                <span
                  v-for="(tag, index) in need.tags"
                  :key="index"
                  class="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm"
                >
                  #{{ tag }}
                </span>
              </div>

              <!-- Description -->
              <div class="prose dark:prose-invert max-w-none mb-6">
                <p class="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                  {{ need.description }}
                </p>
              </div>

              <!-- Location -->
              <div v-if="need.location" class="flex items-center text-gray-600 dark:text-gray-400 mb-6">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{{ need.location.city }}{{ need.location.province }} · {{ need.location.address }}</span>
              </div>

              <!-- Actions -->
              <div class="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                <div class="flex items-center gap-4">
                  <button
                    @click="handleLike"
                    class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300"
                    :class="isLiked ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'hover:bg-gray-100 dark:hover:bg-dark-tertiary text-gray-600 dark:text-gray-400'"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <span>{{ need.stats.likes }}</span>
                  </button>
                  <button
                    class="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-tertiary text-gray-600 dark:text-gray-400 transition-all duration-300"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>{{ need.stats.comments }}</span>
                  </button>
                  <button
                    @click="handleFavorite"
                    class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300"
                    :class="isFavorited ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400' : 'hover:bg-gray-100 dark:hover:bg-dark-tertiary text-gray-600 dark:text-gray-400'"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                    <span>{{ need.stats.favorites }}</span>
                  </button>
                </div>
                <button
                  class="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-tertiary text-gray-600 dark:text-gray-400 transition-all duration-300"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span>分享</span>
                </button>
              </div>
            </div>

            <!-- Comments Section -->
            <div class="card-base p-6 md:p-8">
              <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-6">
                评论 ({{ need.stats.comments }})
              </h2>

              <!-- Comment Input -->
              <div v-if="isLoggedIn" class="mb-6">
                <div class="flex gap-3">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-lg flex-shrink-0">
                    {{ user?.avatar }}
                  </div>
                  <div class="flex-1">
                    <textarea
                      v-model="commentInput"
                      placeholder="写下你的评论..."
                      class="input-base min-h-[80px]"
                      @keyup.ctrl.enter="handleSubmitComment"
                    ></textarea>
                    <div class="flex justify-end mt-2">
                      <button
                        @click="handleSubmitComment"
                        class="btn-primary px-6 py-2"
                        :disabled="isSubmitting || !commentInput.trim()"
                      >
                        发表评论
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <p class="text-center text-gray-600 dark:text-gray-400">
                  <button @click="router.push('/login')" class="text-primary hover:underline">登录</button>
                  后发表评论
                </p>
              </div>

              <!-- Comments List -->
              <div v-if="isLoadingComments" class="text-center py-8">
                <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p class="text-gray-500 dark:text-gray-400 mt-2">加载评论中...</p>
              </div>
              <div v-else-if="comments.length > 0" class="space-y-4">
                <div
                  v-for="comment in comments"
                  :key="comment.id"
                  class="flex gap-3 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-tertiary transition-colors duration-300"
                >
                  <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-lg flex-shrink-0">
                    {{ comment.userAvatar }}
                  </div>
                  <div class="flex-1">
                    <div class="flex items-center justify-between mb-2">
                      <span class="font-medium text-gray-800 dark:text-white">{{ comment.userName }}</span>
                      <span class="text-xs text-gray-500 dark:text-gray-400">{{ comment.createdAt }}</span>
                    </div>
                    <p class="text-gray-700 dark:text-gray-300 mb-2">{{ comment.content }}</p>
                    <div class="flex items-center gap-4">
                      <button
                        class="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-300"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span>{{ comment.likes }}</span>
                      </button>
                      <button
                        class="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors duration-300"
                      >
                        回复
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="text-center py-8 text-gray-500 dark:text-gray-400">
                还没有评论，快来发表第一条评论吧！
              </div>
            </div>
          </div>

          <!-- Right Column - Author Info -->
          <div class="space-y-6">
            <!-- Author Card -->
            <div class="card-base p-6">
              <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-4">发布者</h3>
              <div class="flex items-center gap-3 mb-4">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-xl">
                  {{ need.author.avatar }}
                </div>
                <div class="flex-1">
                  <div class="flex items-center gap-2">
                    <span class="font-semibold text-gray-800 dark:text-white">{{ need.author.name }}</span>
                    <span v-if="need.author.isVip" class="text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-0.5 rounded-full">
                      VIP
                    </span>
                    <span v-if="need.author.isVerified" class="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full">
                      已认证
                    </span>
                  </div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4 text-center">
                <div class="p-3 bg-gray-50 dark:bg-dark-tertiary rounded-xl">
                  <p class="text-lg font-bold text-gray-800 dark:text-white">{{ need.stats.views }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">浏览</p>
                </div>
                <div class="p-3 bg-gray-50 dark:bg-dark-tertiary rounded-xl">
                  <p class="text-lg font-bold text-gray-800 dark:text-white">{{ need.stats.shares }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">分享</p>
                </div>
              </div>
            </div>

            <!-- Stats Card -->
            <div class="card-base p-6">
              <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-4">数据统计</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-400">浏览量</span>
                  <span class="font-semibold text-gray-800 dark:text-white">{{ need.stats.views }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-400">点赞数</span>
                  <span class="font-semibold text-gray-800 dark:text-white">{{ need.stats.likes }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-400">评论数</span>
                  <span class="font-semibold text-gray-800 dark:text-white">{{ need.stats.comments }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-400">收藏数</span>
                  <span class="font-semibold text-gray-800 dark:text-white">{{ need.stats.favorites }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-gray-600 dark:text-gray-400">分享数</span>
                  <span class="font-semibold text-gray-800 dark:text-white">{{ need.stats.shares }}</span>
                </div>
              </div>
            </div>

            <!-- Operation Card (Only for author) -->
            <div v-if="isAuthor" class="card-base p-6">
              <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-4">管理需求</h3>
              <div class="space-y-2">
                <button
                  @click="handleDelete"
                  class="w-full btn-secondary py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  删除需求
                </button>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnMount>

      <!-- Loading State -->
      <AnimateOnMount v-else class="max-w-5xl mx-auto">
        <div class="text-center py-20">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p class="text-gray-500 dark:text-gray-400">加载中...</p>
        </div>
      </AnimateOnMount>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { CreateCommentRequest } from '~/types/need'

const route = useRoute()
const router = useRouter()
const { user, isLoggedIn } = useAuth()
const { getNeedById, likeNeed, unlikeNeed, favoriteNeed, unfavoriteNeed, fetchComments, createComment, deleteComment, isSubmitting, isLoadingComments } = useNeeds()

// 获取需求ID
const needId = computed(() => parseInt(route.params.id as string))

// 需求数据
const need = computed(() => getNeedById(needId.value))

// 评论数据
const comments = ref<any[]>([])
const commentInput = ref('')

// 点赞状态
const isLiked = ref(false)
// 收藏状态
const isFavorited = ref(false)

// 是否是作者
const isAuthor = computed(() => {
  return user.value && need.value && user.value.id === need.value.author.id
})

// 加载评论
onMounted(async () => {
  if (need.value) {
    try {
      comments.value = await fetchComments(needId.value)
    } catch (error) {
      console.error('加载评论失败:', error)
    }
  }
})

// 处理点赞
const handleLike = async () => {
  if (!isLoggedIn.value) {
    toast.warning('请先登录')
    router.push('/login')
    return
  }

  try {
    if (isLiked.value) {
      await unlikeNeed(needId.value)
      isLiked.value = false
    } else {
      await likeNeed(needId.value)
      isLiked.value = true
    }
  } catch (error: any) {
    toast.error(error.message || '操作失败')
  }
}

// 处理收藏
const handleFavorite = async () => {
  if (!isLoggedIn.value) {
    toast.warning('请先登录')
    router.push('/login')
    return
  }

  try {
    if (isFavorited.value) {
      await unfavoriteNeed(needId.value)
      isFavorited.value = false
    } else {
      await favoriteNeed(needId.value)
      isFavorited.value = true
    }
  } catch (error: any) {
    toast.error(error.message || '操作失败')
  }
}

// 处理提交评论
const handleSubmitComment = async () => {
  if (!isLoggedIn.value) {
    toast.warning('请先登录')
    router.push('/login')
    return
  }

  if (!commentInput.value.trim()) {
    toast.warning('请输入评论内容')
    return
  }

  try {
    const commentData: CreateCommentRequest = {
      needId: needId.value,
      content: commentInput.value.trim()
    }
    const newComment = await createComment(commentData)
    comments.value.push(newComment)
    commentInput.value = ''
  } catch (error: any) {
    toast.error(error.message || '发表评论失败')
  }
}

// 处理删除需求
const handleDelete = async () => {
  if (confirm('确定要删除这个需求吗？此操作不可恢复。')) {
    try {
      await deleteComment(needId.value, 0) // 使用特殊ID删除整个需求
      toast.success('需求已删除')
      router.push('/needs')
    } catch (error: any) {
      toast.error(error.message || '删除失败')
    }
  }
}

// 处理返回
const handleBack = () => {
  router.push('/needs')
}

useHead({
  title: `需求详情 - ChatLive`
})
</script>