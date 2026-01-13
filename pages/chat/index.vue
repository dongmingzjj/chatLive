<template>
  <div class="min-h-screen bg-gradient-to-br from-moon-white to-white dark:from-dark-primary dark:to-dark-bg transition-colors duration-500">
    <LayoutHeader />

    <main class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-6 h-[calc(100vh-200px)]">
        <!-- Chat List -->
        <AnimateOnMount>
          <div class="w-full lg:w-1/3 card-base p-4 overflow-hidden flex flex-col">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">聊天列表</h2>
            <div class="flex-1 overflow-y-auto space-y-3">
              <div
                v-for="chat in chats"
                :key="chat.id"
                class="p-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-dark-tertiary cursor-pointer transition-all duration-300 transform hover:scale-102"
                :class="{ 'bg-primary/10 dark:bg-primary/20': selectedChat === chat.id }"
                @click="selectChat(chat.id)"
              >
                <div class="flex items-center">
                  <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-xl mr-3">
                    {{ chat.avatar }}
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between mb-1">
                      <h3 class="font-semibold text-gray-800 dark:text-white truncate">
                        {{ chat.name }}
                      </h3>
                      <span class="text-xs text-gray-500 dark:text-gray-400">{{ chat.time }}</span>
                    </div>
                    <p class="text-sm text-gray-600 dark:text-gray-400 truncate">
                      {{ chat.lastMessage }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnMount>

        <!-- Chat Window -->
        <AnimateOnMount :delay="100">
          <div class="flex-1 card-base p-6 flex flex-col">
            <!-- Chat Header -->
          <div class="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700 mb-4">
            <div class="flex items-center">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-lg mr-3">
                {{ selectedChatData?.avatar }}
              </div>
              <div>
                <h3 class="font-semibold text-gray-800 dark:text-white">
                  {{ selectedChatData?.name }}
                </h3>
                <p class="text-sm text-gray-500 dark:text-gray-400">在线</p>
              </div>
            </div>
            <button class="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-tertiary transition-all duration-300">
              <svg class="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>

          <!-- Messages -->
          <div class="flex-1 overflow-y-auto space-y-4 mb-4">
            <div
              v-for="message in messages"
              :key="message.id"
              class="flex"
              :class="{ 'justify-end': message.isOwn }"
            >
              <div
                class="max-w-[70%] p-4 rounded-2xl"
                :class="message.isOwn
                  ? 'bg-primary text-white rounded-br-md'
                  : 'bg-gray-100 dark:bg-dark-tertiary text-gray-800 dark:text-white rounded-bl-md'"
              >
                <p>{{ message.text }}</p>
                <span class="text-xs opacity-70 mt-1 block">{{ message.time }}</span>
              </div>
            </div>
          </div>

          <!-- Input -->
            <div class="flex items-center space-x-3">
              <input
                v-model="newMessage"
                type="text"
                placeholder="输入消息..."
                class="flex-1 input-base"
                @keyup.enter="sendMessage"
              />
              <button
                @click="sendMessage"
                class="btn-primary px-6 py-3"
              >
                发送
              </button>
            </div>
          </div>
        </AnimateOnMount>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const {
  selectedChat,
  newMessage,
  chats,
  messages,
  selectedChatData,
  selectChat,
  sendMessage
} = useChat()

// 添加认证中间件
definePageMeta({
  middleware: 'auth'
})

useHead({
  title: '聊天室 - ChatLive'
})
</script>