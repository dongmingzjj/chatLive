/**
 * 会员相关类型定义
 */

/**
 * 会员等级
 */
export type MembershipLevel = 'free' | 'pro' | 'enterprise'

/**
 * 会员状态
 */
export type MembershipStatus = 'active' | 'expired' | 'suspended'

/**
 * 会员套餐信息
 */
export interface MembershipPlan {
  /** 套餐ID */
  id: string
  /** 套餐名称 */
  name: string
  /** 套餐等级 */
  level: MembershipLevel
  /** 价格（分） */
  price: number
  /** 周期：月/年 */
  period: 'month' | 'year'
  /** 套餐描述 */
  description: string
  /** 套餐特性 */
  features: MembershipFeature[]
  /** 是否推荐 */
  isRecommended?: boolean
}

/**
 * 会员特性
 */
export interface MembershipFeature {
  /** 特性名称 */
  name: string
  /** 特性描述 */
  description: string
  /** 是否包含 */
  included: boolean
  /** 数量限制（如每日匹配次数、发布数量等） */
  limit?: number
}

/**
 * 会员权限配置
 */
export interface MembershipPermissions {
  /** 每日匹配次数 */
  dailyMatches: number
  /** 每日发布需求数 */
  dailyNeedsPost: number
  /** 是否无限匹配 */
  unlimitedMatches: boolean
  /** 是否优先展示 */
  priorityDisplay: boolean
  /** 是否可建立群聊 */
  canCreateGroup: boolean
  /** 群聊成员上限 */
  groupMemberLimit: number
  /** 是否可查看详细资料 */
  canViewDetailedProfile: boolean
  /** 是否可访问API */
  canAccessAPI: boolean
  /** 是否有专属客服 */
  hasDedicatedSupport: boolean
}

/**
 * 会员订阅信息
 */
export interface Subscription {
  /** 订阅ID */
  id: string
  /** 用户ID */
  userId: string
  /** 套餐ID */
  planId: string
  /** 会员等级 */
  level: MembershipLevel
  /** 订阅状态 */
  status: MembershipStatus
  /** 开始时间 */
  startDate: string
  /** 结束时间 */
  endDate: string
  /** 是否自动续费 */
  autoRenew: boolean
  /** 支付方式 */
  paymentMethod: string
  /** 支付金额（分） */
  amount: number
  /** 订单号 */
  orderNo: string
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
}

/**
 * 订阅请求
 */
export interface SubscribeRequest {
  /** 套餐ID */
  planId: string
  /** 周期：月/年 */
  period: 'month' | 'year'
  /** 支付方式 */
  paymentMethod: 'wechat' | 'alipay' | 'card'
  /** 是否自动续费 */
  autoRenew?: boolean
}

/**
 * 取消订阅请求
 */
export interface CancelSubscriptionRequest {
  /** 订阅ID */
  subscriptionId: string
  /** 取消原因 */
  reason?: string
}

/**
 * 会员等级配置映射
 */
export const MEMBERSHIP_CONFIG: Record<MembershipLevel, MembershipPermissions> = {
  free: {
    dailyMatches: 10,
    dailyNeedsPost: 1,
    unlimitedMatches: false,
    priorityDisplay: false,
    canCreateGroup: false,
    groupMemberLimit: 0,
    canViewDetailedProfile: false,
    canAccessAPI: false,
    hasDedicatedSupport: false,
  },
  pro: {
    dailyMatches: Infinity,
    dailyNeedsPost: 5,
    unlimitedMatches: true,
    priorityDisplay: true,
    canCreateGroup: true,
    groupMemberLimit: 50,
    canViewDetailedProfile: true,
    canAccessAPI: false,
    hasDedicatedSupport: false,
  },
  enterprise: {
    dailyMatches: Infinity,
    dailyNeedsPost: Infinity,
    unlimitedMatches: true,
    priorityDisplay: true,
    canCreateGroup: true,
    groupMemberLimit: 200,
    canViewDetailedProfile: true,
    canAccessAPI: true,
    hasDedicatedSupport: true,
  },
}

/**
 * 会员套餐列表
 */
export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'free',
    name: '免费版',
    level: 'free',
    price: 0,
    period: 'month',
    description: '适合轻度使用',
    features: [
      { name: '每日匹配', description: '每日10次匹配', included: true, limit: 10 },
      { name: '基础聊天', description: '基础聊天功能', included: true },
      { name: '发布需求', description: '发布需求', included: true, limit: 1 },
      { name: '优先展示', description: '需求优先展示', included: false },
      { name: '建立群聊', description: '建立群聊', included: false },
    ],
  },
  {
    id: 'pro-month',
    name: '专业版',
    level: 'pro',
    price: 2900,
    period: 'month',
    description: '适合重度用户',
    features: [
      { name: '无限匹配', description: '无限次匹配', included: true },
      { name: '高级聊天', description: '高级聊天功能', included: true },
      { name: '优先展示', description: '需求优先展示', included: true },
      { name: 'VIP标识', description: 'VIP专属标识', included: true },
      { name: '建立群聊', description: '建立群聊（50人）', included: true, limit: 50 },
    ],
    isRecommended: true,
  },
  {
    id: 'enterprise-month',
    name: '企业版',
    level: 'enterprise',
    price: 9900,
    period: 'month',
    description: '适合团队使用',
    features: [
      { name: '专业版功能', description: '专业版所有功能', included: true },
      { name: '团队协作', description: '团队协作功能', included: true },
      { name: '专属客服', description: '专属客服支持', included: true },
      { name: 'API访问', description: 'API接口访问', included: true },
      { name: '建立群聊', description: '建立群聊（200人）', included: true, limit: 200 },
    ],
  },
]