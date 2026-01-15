<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <AnimateOnMount>
        <div class="max-w-3xl mx-auto">
          <!-- Header -->
          <div class="mb-8">
            <button
              @click="handleBack"
              class="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 mb-4 transition-colors duration-300"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              返回需求广场
            </button>
            <h1 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
              发布需求
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              分享你的需求，找到志同道合的朋友
            </p>
          </div>

          <!-- Form -->
          <div class="card-base p-8">
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- 标题 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  标题 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="form.title"
                  type="text"
                  placeholder="请输入需求标题"
                  class="input-base"
                  :class="{ 'border-red-500 dark:border-red-500': errors.title }"
                  maxlength="50"
                />
                <p v-if="errors.title" class="text-red-500 text-sm mt-1">{{ errors.title }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ form.title.length }}/50</p>
              </div>

              <!-- 分类 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  分类 <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="form.category"
                  class="input-base"
                  :class="{ 'border-red-500 dark:border-red-500': errors.category }"
                >
                  <option value="">请选择分类</option>
                  <option value="技术交流">技术交流</option>
                  <option value="生活分享">生活分享</option>
                  <option value="学习互助">学习互助</option>
                  <option value="娱乐休闲">娱乐休闲</option>
                </select>
                <p v-if="errors.category" class="text-red-500 text-sm mt-1">{{ errors.category }}</p>
              </div>

              <!-- 描述 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  描述 <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="form.description"
                  placeholder="请详细描述你的需求..."
                  class="input-base min-h-[150px]"
                  :class="{ 'border-red-500 dark:border-red-500': errors.description }"
                  maxlength="500"
                ></textarea>
                <p v-if="errors.description" class="text-red-500 text-sm mt-1">{{ errors.description }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ form.description.length }}/500</p>
              </div>

              <!-- 标签 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  标签
                </label>
                <div class="flex flex-wrap gap-2 mb-2">
                  <span
                    v-for="(tag, index) in form.tags"
                    :key="index"
                    class="inline-flex items-center px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {{ tag }}
                    <button
                      type="button"
                      @click="removeTag(index)"
                      class="ml-2 hover:text-red-500 transition-colors duration-300"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                </div>
                <div class="flex gap-2">
                  <input
                    v-model="tagInput"
                    type="text"
                    placeholder="输入标签后按回车添加"
                    class="input-base flex-1"
                    @keyup.enter="addTag"
                  />
                  <button
                    type="button"
                    @click="addTag"
                    class="btn-secondary px-4"
                  >
                    添加
                  </button>
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">最多添加5个标签</p>
              </div>

              <!-- 位置 -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  位置（可选）
                </label>
                <div class="space-y-3">
                  <input
                    v-model="addressInput"
                    type="text"
                    placeholder="请输入地址"
                    class="input-base"
                    @focus="showMap = true"
                  />
                  <ClientOnly>
                    <div v-if="showMap" class="relative h-[300px] rounded-2xl overflow-hidden border-2 border-gray-200 dark:border-gray-700">
                      <NeedMap
                        :needs="[]"
                        :filtered-needs="[]"
                        mode="select"
                        @location-selected="handleLocationSelected"
                      />
                      <button
                        type="button"
                        @click="showMap = false"
                        class="absolute top-4 right-4 bg-white dark:bg-dark-secondary px-4 py-2 rounded-lg shadow-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-dark-tertiary transition-colors duration-300"
                      >
                        关闭地图
                      </button>
                    </div>
                  </ClientOnly>
                  <p v-if="form.location?.address" class="text-sm text-gray-500 dark:text-gray-400">
                    已选择：{{ form.location.address }}
                  </p>
                </div>
              </div>

              <!-- 提交按钮 -->
              <div class="flex gap-4 pt-4">
                <button
                  type="button"
                  @click="handleBack"
                  class="btn-secondary flex-1 py-4"
                >
                  取消
                </button>
                <button
                  type="submit"
                  class="btn-primary flex-1 py-4"
                  :disabled="isSubmitting"
                >
                  <span v-if="isSubmitting">发布中...</span>
                  <span v-else>发布需求</span>
                </button>
              </div>
            </form>
          </div>

          <!-- 提示信息 -->
          <div class="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-200 dark:border-blue-800">
            <div class="flex items-start">
              <svg class="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div class="flex-1">
                <h4 class="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">发布提示</h4>
                <p class="text-xs text-blue-600 dark:text-blue-400">
                  请确保你的需求内容真实、合法，不违反社区规范。违反规范的内容可能会被删除。
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimateOnMount>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { CreateNeedRequest } from '~/types/need'
import { toast } from '~/composables/useGlobalToast'

// 添加认证中间件
definePageMeta({
  middleware: 'auth'
})

const { user, isVip } = useAuth()
const { createNeed, isSubmitting } = useNeeds()
const router = useRouter()

// 表单数据
const form = ref<CreateNeedRequest>({
  title: '',
  description: '',
  category: '',
  tags: [],
  location: undefined
})

// 标签输入
const tagInput = ref('')
const showMap = ref(false)

// 表单错误
const errors = ref<Record<string, string>>({})

// 添加标签
const addTag = () => {
  const tag = tagInput.value.trim()
  if (tag && !form.value.tags.includes(tag)) {
    if (form.value.tags.length >= 5) {
      toast.warning('最多只能添加5个标签')
      return
    }
    form.value.tags.push(tag)
    tagInput.value = ''
  }
}

// 移除标签
const removeTag = (index: number) => {
  form.value.tags.splice(index, 1)
}

// 处理位置选择
const handleLocationSelected = (location: any) => {
  form.value.location = location
  showMap.value = false
}

// 表单验证
const validateForm = (): boolean => {
  errors.value = {}

  if (!form.value.title.trim()) {
    errors.value.title = '请输入标题'
  } else if (form.value.title.length < 5) {
    errors.value.title = '标题至少5个字符'
  }

  if (!form.value.category) {
    errors.value.category = '请选择分类'
  }

  if (!form.value.description.trim()) {
    errors.value.description = '请输入描述'
  } else if (form.value.description.length < 10) {
    errors.value.description = '描述至少10个字符'
  }

  return Object.keys(errors.value).length === 0
}

// 处理提交
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  // 检查会员权限
  if (user.value?.membership.level === 'free') {
    // 这里可以检查用户今天是否已经发布过需求
    // 暂时跳过这个检查
  }

  try {
    await createNeed(form.value)
    toast.success('需求发布成功！')
    router.push('/needs')
  } catch (error: any) {
    toast.error(error.message || '发布失败，请重试')
  }
}

// 处理返回
const handleBack = () => {
  if (form.value.title || form.value.description || form.value.tags.length > 0) {
    if (confirm('确定要离开吗？未保存的内容将丢失。')) {
      router.push('/needs')
    }
  } else {
    router.push('/needs')
  }
}

useHead({
  title: '发布需求 - ChatLive'
})
</script>