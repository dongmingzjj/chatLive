export interface Chat {
  id: number
  name: string
  avatar: string
  lastMessage: string
  time: string
}

export interface Message {
  id: number
  text: string
  isOwn: boolean
  time: string
}

export const useChat = () => {
  const selectedChat = ref(1)
  const newMessage = ref('')

  const chats = ref<Chat[]>([
    { id: 1, name: '张三', avatar: '👨‍💻', lastMessage: '好的，明天见！', time: '10:30' },
    { id: 2, name: '李四', avatar: '🏃', lastMessage: '周末有空一起爬山吗？', time: '09:15' },
    { id: 3, name: '王五', avatar: '📊', lastMessage: '代码已经提交了', time: '昨天' },
    { id: 4, name: '技术交流群', avatar: '💬', lastMessage: 'Vue3 的新特性很棒', time: '昨天' }
  ])

  const messages = ref<Message[]>([
    { id: 1, text: '你好！最近怎么样？', isOwn: false, time: '10:00' },
    { id: 2, text: '挺好的，在学习 Vue3', isOwn: true, time: '10:05' },
    { id: 3, text: 'Vue3 确实很棒，Composition API 让代码更清晰', isOwn: false, time: '10:10' },
    { id: 4, text: '是的，我也这么觉得', isOwn: true, time: '10:15' },
    { id: 5, text: '好的，明天见！', isOwn: false, time: '10:30' }
  ])

  const selectedChatData = computed(() =>
    chats.value.find(c => c.id === selectedChat.value)
  )

  const selectChat = (id: number) => {
    selectedChat.value = id
  }

  const sendMessage = () => {
    if (!newMessage.value.trim()) return

    messages.value.push({
      id: messages.value.length + 1,
      text: newMessage.value,
      isOwn: true,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    })

    newMessage.value = ''
  }

  return {
    selectedChat,
    newMessage,
    chats,
    messages,
    selectedChatData,
    selectChat,
    sendMessage
  }
}