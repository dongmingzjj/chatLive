import type { Need, NeedAuthor, NeedLocation, NeedStats } from '~/types/need'

export const useNeeds = () => {
  const isLoading = ref(false)
  const searchQuery = ref('')

  const needs = ref<Need[]>([
    {
      id: 1,
      title: '寻找 Vue3 开发伙伴',
      description: '正在学习 Vue3 和 Nuxt3，希望找到一起学习交流的小伙伴，互相分享经验，共同进步。',
      category: '技术交流',
      tags: ['Vue3', 'Nuxt3', '前端开发'],
      author: {
        id: '1',
        name: '张三',
        avatar: '👨‍💻',
        isVip: true,
        isVerified: true
      },
      stats: {
        likes: 128,
        comments: 32,
        views: 520,
        favorites: 45,
        shares: 12
      },
      createdAt: '2小时前',
      updatedAt: '2小时前',
      height: 'h-80',
      location: {
        latitude: 39.9042,
        longitude: 116.4074,
        city: '北京市',
        province: '北京',
        address: '朝阳区'
      },
      status: 'active',
      isPinned: false
    },
    {
      id: 2,
      title: '周末一起去爬山吧',
      description: '这个周末天气不错，想找几个人一起去爬山，路线已经规划好了，适合新手。',
      category: '生活分享',
      tags: ['户外', '运动', '交友'],
      author: {
        id: '2',
        name: '李四',
        avatar: '🏃',
        isVip: false,
        isVerified: false
      },
      stats: {
        likes: 89,
        comments: 15,
        views: 320,
        favorites: 28,
        shares: 8
      },
      createdAt: '5小时前',
      updatedAt: '5小时前',
      height: 'h-64',
      location: {
        latitude: 31.2304,
        longitude: 121.4737,
        city: '上海市',
        province: '上海',
        address: '黄浦区'
      },
      status: 'active',
      isPinned: false
    },
    {
      id: 3,
      title: 'Python 数据分析学习小组',
      description: '组建一个 Python 数据分析学习小组，每周一起学习讨论，有项目实践机会。',
      category: '学习互助',
      tags: ['Python', '数据分析', '机器学习'],
      author: {
        id: '3',
        name: '王五',
        avatar: '📊',
        isVip: true,
        isVerified: true
      },
      stats: {
        likes: 256,
        comments: 67,
        views: 890,
        favorites: 89,
        shares: 25
      },
      createdAt: '1天前',
      updatedAt: '1天前',
      height: 'h-96',
      location: {
        latitude: 23.1291,
        longitude: 113.2644,
        city: '广州市',
        province: '广东',
        address: '天河区'
      },
      status: 'active',
      isPinned: true
    },
    {
      id: 4,
      title: '游戏开黑队友招募',
      description: '王者荣耀、英雄联盟、绝地求生等，晚上8点后有空，欢迎加入！',
      category: '娱乐休闲',
      tags: ['游戏', '开黑', '电竞'],
      author: {
        id: '4',
        name: '赵六',
        avatar: '🎮',
        isVip: false,
        isVerified: false
      },
      stats: {
        likes: 312,
        comments: 89,
        views: 1200,
        favorites: 156,
        shares: 42
      },
      createdAt: '1天前',
      updatedAt: '1天前',
      height: 'h-72',
      location: {
        latitude: 30.5728,
        longitude: 104.0668,
        city: '成都市',
        province: '四川',
        address: '武侯区'
      },
      status: 'active',
      isPinned: false
    },
    {
      id: 5,
      title: 'React Native 开发经验分享',
      description: '有3年 React Native 开发经验，可以帮助解决开发中遇到的问题，或者一起探讨新特性。',
      category: '技术交流',
      tags: ['React Native', '移动开发', '跨平台'],
      author: {
        id: '5',
        name: '钱七',
        avatar: '📱',
        isVip: true,
        isVerified: true
      },
      stats: {
        likes: 198,
        comments: 45,
        views: 680,
        favorites: 72,
        shares: 18
      },
      createdAt: '2天前',
      updatedAt: '2天前',
      height: 'h-84',
      location: {
        latitude: 22.5431,
        longitude: 114.0579,
        city: '深圳市',
        province: '广东',
        address: '南山区'
      },
      status: 'active',
      isPinned: false
    },
    {
      id: 6,
      title: '英语口语练习伙伴',
      description: '想提高英语口语水平，找一个英语母语者或者同样想练习口语的朋友，每天30分钟对话。',
      category: '学习互助',
      tags: ['英语', '口语', '语言学习'],
      author: {
        id: '6',
        name: '孙八',
        avatar: '🗣️',
        isVip: false,
        isVerified: false
      },
      stats: {
        likes: 76,
        comments: 18,
        views: 290,
        favorites: 22,
        shares: 6
      },
      createdAt: '3天前',
      updatedAt: '3天前',
      height: 'h-68',
      location: {
        latitude: 29.5630,
        longitude: 106.5516,
        city: '重庆市',
        province: '重庆',
        address: '渝中区'
      },
      status: 'active',
      isPinned: false
    }
  ])

  const filteredNeeds = computed(() => {
    if (!searchQuery.value) return needs.value
    return needs.value.filter(need =>
      need.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      need.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      need.tags.some(tag => tag.toLowerCase().includes(searchQuery.value.toLowerCase()))
    )
  })

  const loadMore = async () => {
    isLoading.value = true
    try {
      // TODO: 实现加载更多数据的逻辑
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('加载失败:', error)
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    searchQuery,
    needs,
    filteredNeeds,
    loadMore
  }
}