import type {
  Need,
  NeedAuthor,
  NeedLocation,
  NeedStats,
  CreateNeedRequest,
  UpdateNeedRequest,
  NeedComment,
  CreateCommentRequest
} from '~/types/need'

/**
 * 需求管理 Composable
 */
export const useNeeds = () => {
  const { user, isLoggedIn, isVip, isVerified } = useAuth()

  // 加载状态
  const isLoading = ref(false)
  const isSubmitting = ref(false)

  // 搜索和筛选
  const searchQuery = ref('')
  const selectedCategory = ref('')
  const sortBy = ref<'latest' | 'popular' | 'vip' | 'nearest'>('latest')

  // 分页
  const currentPage = ref(1)
  const pageSize = ref(10)
  const hasMore = ref(true)

  // 评论相关
  const comments = ref<NeedComment[]>([])
  const isLoadingComments = ref(false)

  // 模拟数据存储
  const mockNeeds = ref<Need[]>([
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

  // 模拟评论数据
  const mockComments: Record<number, NeedComment[]> = {
    1: [
      {
        id: 1,
        needId: 1,
        userId: '2',
        userName: '李四',
        userAvatar: '🏃',
        content: '我也在学习Vue3，可以一起交流！',
        likes: 5,
        createdAt: '1小时前'
      },
      {
        id: 2,
        needId: 1,
        userId: '3',
        userName: '王五',
        userAvatar: '📊',
        content: 'Nuxt3确实很强大，SSR性能提升很大。',
        likes: 8,
        createdAt: '30分钟前'
      }
    ],
    3: [
      {
        id: 3,
        needId: 3,
        userId: '1',
        userName: '张三',
        userAvatar: '👨‍💻',
        content: '我感兴趣，可以加入吗？',
        likes: 12,
        createdAt: '2小时前'
      }
    ]
  }

  // 需求列表
  const needs = computed(() => {
    let result = [...mockNeeds.value]

    // 搜索过滤
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(need =>
        need.title.toLowerCase().includes(query) ||
        need.description.toLowerCase().includes(query) ||
        need.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    // 分类过滤
    if (selectedCategory.value) {
      result = result.filter(need => need.category === selectedCategory.value)
    }

    // 排序
    switch (sortBy.value) {
      case 'latest':
        result.sort((a, b) => b.id - a.id)
        break
      case 'popular':
        result.sort((a, b) => b.stats.likes - a.stats.likes)
        break
      case 'vip':
        result.sort((a, b) => {
          if (a.author.isVip && !b.author.isVip) return -1
          if (!a.author.isVip && b.author.isVip) return 1
          return b.id - a.id
        })
        break
      case 'nearest':
        // 暂时按ID排序，实际应该按距离排序
        result.sort((a, b) => b.id - a.id)
        break
    }

    return result
  })

  // 过滤后的需求（用于列表展示）
  const filteredNeeds = computed(() => {
    return needs.value
  })

  /**
   * 获取需求详情
   */
  const getNeedById = (id: number): Need | undefined => {
    return mockNeeds.value.find(need => need.id === id)
  }

  /**
   * 创建需求
   */
  const createNeed = async (data: CreateNeedRequest): Promise<Need> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    isSubmitting.value = true
    try {
      // TODO: 调用创建需求API
      // const response = await $fetch<{ need: Need }>('/api/needs', { method: 'POST', body: data })

      // 模拟创建需求
      await new Promise(resolve => setTimeout(resolve, 1000))

      const newNeed: Need = {
        id: Date.now(),
        title: data.title,
        description: data.description,
        category: data.category,
        tags: data.tags,
        author: {
          id: user.value!.id,
          name: user.value!.nickname || user.value!.username,
          avatar: user.value!.avatar,
          isVip: isVip.value,
          isVerified: isVerified.value
        },
        stats: {
          likes: 0,
          comments: 0,
          views: 0,
          favorites: 0,
          shares: 0
        },
        createdAt: '刚刚',
        updatedAt: '刚刚',
        location: data.location,
        status: 'active',
        isPinned: false
      }

      mockNeeds.value.unshift(newNeed)

      return newNeed
    } catch (error) {
      console.error('创建需求失败:', error)
      throw error
    } finally {
      isSubmitting.value = false
    }
  }

  /**
   * 更新需求
   */
  const updateNeed = async (id: number, data: UpdateNeedRequest): Promise<Need> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    const need = getNeedById(id)
    if (!need) {
      throw new Error('需求不存在')
    }

    if (need.author.id !== user.value!.id) {
      throw new Error('无权限修改此需求')
    }

    isSubmitting.value = true
    try {
      // TODO: 调用更新需求API
      // const response = await $fetch<{ need: Need }>(`/api/needs/${id}`, { method: 'PUT', body: data })

      // 模拟更新需求
      await new Promise(resolve => setTimeout(resolve, 500))

      const updatedNeed = {
        ...need,
        ...data,
        updatedAt: '刚刚'
      }

      const index = mockNeeds.value.findIndex(n => n.id === id)
      if (index !== -1) {
        mockNeeds.value[index] = updatedNeed
      }

      return updatedNeed
    } catch (error) {
      console.error('更新需求失败:', error)
      throw error
    } finally {
      isSubmitting.value = false
    }
  }

  /**
   * 删除需求
   */
  const deleteNeed = async (id: number): Promise<void> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    const need = getNeedById(id)
    if (!need) {
      throw new Error('需求不存在')
    }

    if (need.author.id !== user.value!.id) {
      throw new Error('无权限删除此需求')
    }

    isSubmitting.value = true
    try {
      // TODO: 调用删除需求API
      // await $fetch(`/api/needs/${id}`, { method: 'DELETE' })

      // 模拟删除需求
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = mockNeeds.value.findIndex(n => n.id === id)
      if (index !== -1) {
        mockNeeds.value.splice(index, 1)
      }
    } catch (error) {
      console.error('删除需求失败:', error)
      throw error
    } finally {
      isSubmitting.value = false
    }
  }

  /**
   * 点赞需求
   */
  const likeNeed = async (id: number): Promise<void> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    const need = getNeedById(id)
    if (!need) {
      throw new Error('需求不存在')
    }

    try {
      // TODO: 调用点赞API
      // await $fetch(`/api/needs/${id}/like`, { method: 'POST' })

      // 模拟点赞
      need.stats.likes++
    } catch (error) {
      console.error('点赞失败:', error)
      throw error
    }
  }

  /**
   * 取消点赞
   */
  const unlikeNeed = async (id: number): Promise<void> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    const need = getNeedById(id)
    if (!need) {
      throw new Error('需求不存在')
    }

    try {
      // TODO: 调用取消点赞API
      // await $fetch(`/api/needs/${id}/like`, { method: 'DELETE' })

      // 模拟取消点赞
      need.stats.likes = Math.max(0, need.stats.likes - 1)
    } catch (error) {
      console.error('取消点赞失败:', error)
      throw error
    }
  }

  /**
   * 收藏需求
   */
  const favoriteNeed = async (id: number): Promise<void> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    const need = getNeedById(id)
    if (!need) {
      throw new Error('需求不存在')
    }

    try {
      // TODO: 调用收藏API
      // await $fetch(`/api/needs/${id}/favorite`, { method: 'POST' })

      // 模拟收藏
      need.stats.favorites++
    } catch (error) {
      console.error('收藏失败:', error)
      throw error
    }
  }

  /**
   * 取消收藏
   */
  const unfavoriteNeed = async (id: number): Promise<void> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    const need = getNeedById(id)
    if (!need) {
      throw new Error('需求不存在')
    }

    try {
      // TODO: 调用取消收藏API
      // await $fetch(`/api/needs/${id}/favorite`, { method: 'DELETE' })

      // 模拟取消收藏
      need.stats.favorites = Math.max(0, need.stats.favorites - 1)
    } catch (error) {
      console.error('取消收藏失败:', error)
      throw error
    }
  }

  /**
   * 获取需求评论
   */
  const fetchComments = async (needId: number): Promise<NeedComment[]> => {
    isLoadingComments.value = true
    try {
      // TODO: 调用获取评论API
      // const response = await $fetch<{ comments: NeedComment[] }>(`/api/needs/${needId}/comments`)

      // 模拟获取评论
      await new Promise(resolve => setTimeout(resolve, 500))

      comments.value = mockComments[needId] || []
      return comments.value
    } catch (error) {
      console.error('获取评论失败:', error)
      throw error
    } finally {
      isLoadingComments.value = false
    }
  }

  /**
   * 创建评论
   */
  const createComment = async (data: CreateCommentRequest): Promise<NeedComment> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    isSubmitting.value = true
    try {
      // TODO: 调用创建评论API
      // const response = await $fetch<{ comment: NeedComment }>(`/api/needs/${data.needId}/comments`, { method: 'POST', body: data })

      // 模拟创建评论
      await new Promise(resolve => setTimeout(resolve, 500))

      const newComment: NeedComment = {
        id: Date.now(),
        needId: data.needId,
        userId: user.value!.id,
        userName: user.value!.nickname || user.value!.username,
        userAvatar: user.value!.avatar,
        content: data.content,
        parentId: data.parentId,
        likes: 0,
        createdAt: '刚刚'
      }

      if (!mockComments[data.needId]) {
        mockComments[data.needId] = []
      }
      mockComments[data.needId].push(newComment)
      comments.value.push(newComment)

      // 更新需求评论数
      const need = getNeedById(data.needId)
      if (need) {
        need.stats.comments++
      }

      return newComment
    } catch (error) {
      console.error('创建评论失败:', error)
      throw error
    } finally {
      isSubmitting.value = false
    }
  }

  /**
   * 删除评论
   */
  const deleteComment = async (needId: number, commentId: number): Promise<void> => {
    if (!isLoggedIn.value) {
      throw new Error('请先登录')
    }

    isSubmitting.value = true
    try {
      // TODO: 调用删除评论API
      // await $fetch(`/api/needs/${needId}/comments/${commentId}`, { method: 'DELETE' })

      // 模拟删除评论
      await new Promise(resolve => setTimeout(resolve, 500))

      const index = comments.value.findIndex(c => c.id === commentId)
      if (index !== -1) {
        comments.value.splice(index, 1)
      }

      // 更新需求评论数
      const need = getNeedById(needId)
      if (need) {
        need.stats.comments = Math.max(0, need.stats.comments - 1)
      }
    } catch (error) {
      console.error('删除评论失败:', error)
      throw error
    } finally {
      isSubmitting.value = false
    }
  }

  /**
   * 加载更多
   */
  const loadMore = async (): Promise<void> => {
    if (isLoading.value || !hasMore.value) {
      return
    }

    isLoading.value = true
    try {
      // TODO: 调用加载更多API
      // const response = await $fetch<{ items: Need[], hasNext: boolean }>(`/api/needs?page=${currentPage.value + 1}&pageSize=${pageSize.value}`)

      // 模拟加载更多
      await new Promise(resolve => setTimeout(resolve, 1000))

      currentPage.value++
      hasMore.value = currentPage.value < 5 // 模拟最多5页
    } catch (error) {
      console.error('加载更多失败:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 刷新需求列表
   */
  const refresh = async (): Promise<void> => {
    isLoading.value = true
    try {
      currentPage.value = 1
      hasMore.value = true

      // TODO: 调用刷新API
      // const response = await $fetch<{ items: Need[], total: number }>('/api/needs')

      // 模拟刷新
      await new Promise(resolve => setTimeout(resolve, 500))
    } catch (error) {
      console.error('刷新失败:', error)
      throw error
    } finally {
      isLoading.value = false
    }
  }

  return {
    // 状态
    isLoading,
    isSubmitting,
    isLoadingComments,
    searchQuery,
    selectedCategory,
    sortBy,
    currentPage,
    pageSize,
    hasMore,
    needs,
    filteredNeeds,
    comments,

    // 方法
    getNeedById,
    createNeed,
    updateNeed,
    deleteNeed,
    likeNeed,
    unlikeNeed,
    favoriteNeed,
    unfavoriteNeed,
    fetchComments,
    createComment,
    deleteComment,
    loadMore,
    refresh
  }
}