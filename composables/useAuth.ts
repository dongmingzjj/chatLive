import type { User, LoginRequest, RegisterRequest, SendCodeRequest, UpdateProfileRequest, MembershipLevel } from '~/types/user'

// 存储键名
const STORAGE_KEY = 'chatlive_user'

/**
 * 从本地存储加载用户信息
 */
const loadUserFromStorage = (): User | null => {
  if (process.client) {
    try {
      const userData = localStorage.getItem(STORAGE_KEY)
      if (userData) {
        return JSON.parse(userData)
      }
    } catch (error) {
      console.error('从本地存储加载用户信息失败:', error)
    }
  }
  return null
}

/**
 * 保存用户信息到本地存储
 */
const saveUserToStorage = (userData: User | null): void => {
  if (process.client) {
    try {
      if (userData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch (error) {
      console.error('保存用户信息到本地存储失败:', error)
    }
  }
}

/**
 * 认证管理 Composable
 */
export const useAuth = () => {
// 用户信息
  const user = ref<User | null>(loadUserFromStorage())
  const isLoggedIn = computed(() => !!user.value)
  const isVip = computed(() => {
    return user.value?.membership.status === 'active' &&
           (user.value?.membership.level === 'pro' || user.value?.membership.level === 'enterprise')
  })
  const isVerified = computed(() => user.value?.verification.isVerified ?? false)
  const membershipLevelLabel = computed(() => {
    if (!user.value) return '未登录'
    const levelMap: Record<MembershipLevel, string> = {
      free: '免费版',
      pro: '专业版',
      enterprise: '企业版'
    }
    return levelMap[user.value.membership.level]
  })

  // 监听用户信息变化，自动保存到本地存储
  watch(user, (newUser) => {
    saveUserToStorage(newUser)
  }, { deep: true })

  /**
   * 发送验证码
   */
  const sendCode = async (phone: string): Promise<boolean> => {
    try {
      // TODO: 调用发送验证码API
      const request: SendCodeRequest = { phone }
      // const response = await $fetch('/api/auth/send-code', { method: 'POST', body: request })
      
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      return true
    } catch (error) {
      console.error('发送验证码失败:', error)
      throw error
    }
  }

  /**
   * 用户登录
   */
  const login = async (credentials: LoginRequest): Promise<User> => {
    try {
      // TODO: 调用登录API
      // const response = await $fetch<LoginResponse>('/api/auth/login', { method: 'POST', body: credentials })

      // 模拟登录成功
      const isDebugUser = credentials.phone === '13800138000'
      const mockUser: User = {
        id: isDebugUser ? 'debug_user' : '1',
        phone: credentials.phone,
        username: isDebugUser ? '调试用户' : '用户' + credentials.phone.slice(-4),
        nickname: isDebugUser ? '调试用户' : '用户' + credentials.phone.slice(-4),
        avatar: isDebugUser ? '🧪' : '👤',
        email: isDebugUser ? 'debug@chatlive.com' : undefined,
        gender: isDebugUser ? 'other' : undefined,
        birthday: undefined,
        bio: isDebugUser ? '这是一个调试用户账户' : undefined,
        location: {
          city: '北京市',
          province: '北京',
          latitude: 39.9042,
          longitude: 116.4074,
          address: '朝阳区'
        },
        stats: {
          followers: isDebugUser ? 100 : 0,
          following: isDebugUser ? 50 : 0,
          friends: isDebugUser ? 30 : 0,
          needsPosted: isDebugUser ? 10 : 0,
          likesReceived: isDebugUser ? 500 : 0
        },
        membership: {
          level: 'free',
          status: 'active',
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
          autoRenew: false
        },
        verification: {
          isVerified: false,
          method: 'face_recognition'
        },
        status: 'active',
        role: 'user',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      }

      user.value = mockUser
      return mockUser
    } catch (error) {
      console.error('登录失败:', error)
      throw error
    }
  }

  /**
   * 用户注册
   */
  const register = async (data: RegisterRequest): Promise<User> => {
    try {
      // TODO: 调用注册API
      // const response = await $fetch<LoginResponse>('/api/auth/register', { method: 'POST', body: data })
      
      // 模拟注册成功
      const mockUser: User = {
        id: Date.now().toString(),
        phone: data.phone,
        username: data.username,
        nickname: data.username,
        avatar: '👤',
        email: undefined,
        gender: undefined,
        birthday: undefined,
        bio: undefined,
        location: {
          city: '北京市',
          province: '北京'
        },
        stats: {
          followers: 0,
          following: 0,
          friends: 0,
          needsPosted: 0,
          likesReceived: 0
        },
        membership: {
          level: 'free',
          status: 'active',
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
          autoRenew: false
        },
        verification: {
          isVerified: false,
          method: 'face_recognition'
        },
        status: 'active',
        role: 'user',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      }
      
      user.value = mockUser
      return mockUser
    } catch (error) {
      console.error('注册失败:', error)
      throw error
    }
  }

  /**
   * 用户登出
   */
  const logout = async (): Promise<void> => {
    try {
      // TODO: 调用登出API
      // await $fetch('/api/auth/logout', { method: 'POST' })

      // 清空用户信息
      user.value = null

      // 清空所有本地存储
      if (process.client) {
        localStorage.clear()
        sessionStorage.clear()
      }
    } catch (error) {
      console.error('登出失败:', error)
      throw error
    }
  }

  /**
   * 切换会员等级（调试功能）
   */
  const switchMembershipLevel = (level: MembershipLevel): void => {
    if (!user.value) {
      console.warn('用户未登录，无法切换会员等级')
      return
    }

    const now = new Date()
    const endDate = new Date()
    endDate.setFullYear(endDate.getFullYear() + 1)

    user.value = {
      ...user.value,
      membership: {
        ...user.value.membership,
        level,
        status: 'active',
        startDate: now.toISOString(),
        endDate: endDate.toISOString(),
        autoRenew: false
      },
      updatedAt: now.toISOString()
    }
  }

  /**
   * 切换实名认证状态（调试功能）
   */
  const toggleVerification = (isVerified: boolean): void => {
    if (!user.value) {
      console.warn('用户未登录，无法切换认证状态')
      return
    }

    user.value = {
      ...user.value,
      verification: {
        ...user.value.verification,
        isVerified,
        verifiedAt: isVerified ? new Date().toISOString() : undefined
      },
      updatedAt: new Date().toISOString()
    }
  }

  /**
   * 更新用户资料
   */
  const updateProfile = async (data: UpdateProfileRequest): Promise<User> => {
    try {
      // TODO: 调用更新资料API
      // const response = await $fetch<{ user: User }>('/api/user/profile', { method: 'PUT', body: data })
      
      if (user.value) {
        user.value = { ...user.value, ...data, updatedAt: new Date().toISOString() }
      }
      
      return user.value!
    } catch (error) {
      console.error('更新资料失败:', error)
      throw error
    }
  }

  /**
   * 获取当前用户信息
   */
  const fetchUser = async (): Promise<User | null> => {
    try {
      // TODO: 调用获取用户信息API
      // const response = await $fetch<{ user: User }>('/api/user/me')
      
      // 模拟从本地存储获取
      return user.value
    } catch (error) {
      console.error('获取用户信息失败:', error)
      return null
    }
  }

  /**
   * 刷新用户信息
   */
  const refreshUser = async (): Promise<void> => {
    const freshUser = await fetchUser()
    if (freshUser) {
      user.value = freshUser
    }
  }

  /**
   * 检查登录状态
   */
  const checkAuth = async (): Promise<boolean> => {
    try {
      const currentUser = await fetchUser()
      return !!currentUser
    } catch (error) {
      return false
    }
  }

  return {
    // 状态
    user,
    isLoggedIn,
    isVip,
    isVerified,
    membershipLevelLabel,

    // 方法
    sendCode,
    login,
    register,
    logout,
    updateProfile,
    fetchUser,
    refreshUser,
    checkAuth,

    // 调试方法
    switchMembershipLevel,
    toggleVerification
  }
}