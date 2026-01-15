<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-8">
          Modal 弹窗组件示例
        </h1>

        <!-- 示例按钮 -->
        <div class="space-y-6">
          <!-- 基础弹窗 -->
          <div class="card-base p-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">基础弹窗</h2>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              最简单的弹窗，只有标题和内容
            </p>
            <button @click="showBasicModal = true" class="btn-primary px-6 py-3">
              打开基础弹窗
            </button>

            <Modal
              v-model:isOpen="showBasicModal"
              title="基础弹窗"
              @close="showBasicModal = false"
            >
              <p class="text-gray-700 dark:text-gray-300">
                这是一个基础的弹窗示例。你可以在这里放置任何内容。
              </p>
            </Modal>
          </div>

          <!-- 带自定义按钮的弹窗 -->
          <div class="card-base p-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">确认弹窗</h2>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              带有自定义操作按钮的弹窗
            </p>
            <button @click="showConfirmModal = true" class="btn-secondary px-6 py-3">
              打开确认弹窗
            </button>

            <Modal
              v-model:isOpen="showConfirmModal"
              title="确认操作"
              @close="showConfirmModal = false"
            >
              <p class="text-gray-700 dark:text-gray-300 mb-4">
                你确定要执行此操作吗？此操作将无法撤销。
              </p>

              <template #footer>
                <div class="flex gap-3 justify-end">
                  <button
                    @click="showConfirmModal = false"
                    class="btn-secondary px-6 py-2"
                  >
                    取消
                  </button>
                  <button
                    @click="handleConfirm"
                    class="btn-primary px-6 py-2"
                  >
                    确认
                  </button>
                </div>
              </template>
            </Modal>
          </div>

          <!-- 自定义头部的弹窗 -->
          <div class="card-base p-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">自定义头部</h2>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              使用 slot 自定义弹窗头部
            </p>
            <button @click="showCustomHeaderModal = true" class="btn-primary px-6 py-3">
              打开自定义头部弹窗
            </button>

            <Modal
              v-model:isOpen="showCustomHeaderModal"
              @close="showCustomHeaderModal = false"
            >
              <template #header>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-white">
                    🎨
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-gray-800 dark:text-white">
                      自定义头部
                    </h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400">
                      完全自定义的头部样式
                    </p>
                  </div>
                </div>
              </template>

              <p class="text-gray-700 dark:text-gray-300">
                你可以使用 slot 完全自定义弹窗的头部、内容和底部。
              </p>
            </Modal>
          </div>

          <!-- 表单弹窗 -->
          <div class="card-base p-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">表单弹窗</h2>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              在弹窗中嵌入表单
            </p>
            <button @click="showFormModal = true" class="btn-primary px-6 py-3">
              打开表单弹窗
            </button>

            <Modal
              v-model:isOpen="showFormModal"
              title="添加新项目"
              @close="showFormModal = false"
            >
              <form @submit.prevent="handleSubmit" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    项目名称
                  </label>
                  <input
                    v-model="formData.name"
                    type="text"
                    class="input-base"
                    placeholder="请输入项目名称"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    描述
                  </label>
                  <textarea
                    v-model="formData.description"
                    class="input-base min-h-[100px]"
                    placeholder="请输入项目描述"
                  ></textarea>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    类型
                  </label>
                  <select v-model="formData.type" class="input-base">
                    <option value="">请选择类型</option>
                    <option value="tech">技术</option>
                    <option value="design">设计</option>
                    <option value="marketing">营销</option>
                  </select>
                </div>
              </form>

              <template #footer>
                <div class="flex gap-3 justify-end">
                  <button
                    @click="showFormModal = false"
                    class="btn-secondary px-6 py-2"
                  >
                    取消
                  </button>
                  <button
                    @click="handleSubmit"
                    class="btn-primary px-6 py-2"
                  >
                    保存
                  </button>
                </div>
              </template>
            </Modal>
          </div>

          <!-- 不显示关闭按钮 -->
          <div class="card-base p-6">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">强制操作弹窗</h2>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              不显示关闭按钮，必须通过操作才能关闭
            </p>
            <button @click="showForceModal = true" class="btn-primary px-6 py-3">
              打开强制操作弹窗
            </button>

            <Modal
              v-model:isOpen="showForceModal"
              title="重要提示"
              :show-close="false"
              @close="showForceModal = false"
            >
              <p class="text-gray-700 dark:text-gray-300 mb-4">
                这是一个强制操作弹窗，右上角的关闭按钮已被隐藏。
              </p>
              <p class="text-gray-700 dark:text-gray-300 mb-4">
                用户必须点击下方的按钮才能关闭弹窗。
              </p>

              <template #footer>
                <div class="flex gap-3 justify-end">
                  <button
                    @click="showForceModal = false"
                    class="btn-primary px-6 py-2"
                  >
                    我知道了
                  </button>
                </div>
              </template>
            </Modal>
          </div>
        </div>

        <!-- 使用说明 -->
        <div class="card-base p-6 mt-8">
          <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">使用说明</h2>
          <div class="space-y-4 text-gray-700 dark:text-gray-300">
            <div>
              <h3 class="font-semibold mb-2">基础用法</h3>
              <pre class="bg-gray-100 dark:bg-dark-tertiary p-4 rounded-xl overflow-x-auto text-sm"><code>&lt;Modal
  v-model:isOpen="showModal"
  title="标题"
  @close="showModal = false"
&gt;
  &lt;p&gt;内容&lt;/p&gt;
&lt;/Modal&gt;</code></pre>
            </div>

            <div>
              <h3 class="font-semibold mb-2">Props</h3>
              <ul class="list-disc list-inside space-y-1">
                <li><code class="text-primary">isOpen</code> - 是否显示弹窗（支持 v-model）</li>
                <li><code class="text-primary">title</code> - 弹窗标题</li>
                <li><code class="text-primary">showClose</code> - 是否显示关闭按钮（默认 true）</li>
                <li><code class="text-primary">closeOnBackdropClick</code> - 点击背景是否关闭（默认 true）</li>
                <li><code class="text-primary">closeOnEscape</code> - 按 ESC 是否关闭（默认 true）</li>
              </ul>
            </div>

            <div>
              <h3 class="font-semibold mb-2">Slots</h3>
              <ul class="list-disc list-inside space-y-1">
                <li><code class="text-primary">header</code> - 自定义头部内容</li>
                <li><code class="text-primary">default</code> - 弹窗主体内容</li>
                <li><code class="text-primary">footer</code> - 底部操作区域</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
import { toast } from '~/composables/useGlobalToast'

// 弹窗状态
const showBasicModal = ref(false)
const showConfirmModal = ref(false)
const showCustomHeaderModal = ref(false)
const showFormModal = ref(false)
const showForceModal = ref(false)

// 表单数据
const formData = ref({
  name: '',
  description: '',
  type: ''
})

// 处理确认
const handleConfirm = () => {
  toast.success('操作已确认！')
  showConfirmModal.value = false
}

// 处理表单提交
const handleSubmit = () => {
  console.log('表单数据:', formData.value)
  toast.success('表单已提交！')
  showFormModal.value = false
  // 重置表单
  formData.value = {
    name: '',
    description: '',
    type: ''
  }
}

useHead({
  title: 'Modal 弹窗示例 - ChatLive'
})
</script>