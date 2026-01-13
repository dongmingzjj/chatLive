/**
 * 用户相关类型定义
 */

/**
 * 性别类型
 */
export type Gender = 'male' | 'female' | 'other'

/**
 * 账户状态
 */
export type AccountStatus = 'active' | 'banned' | 'suspended'

/**
 * 用户角色
 */
export type UserRole = 'user' | 'admin' | 'moderator'

/**
 * 用户位置信息
 */
export interface UserLocation {
  /** 城市 */
  city: string
  /** 省份 */
  province: string
  /** 纬度 */
  latitude?: number
  /** 经度 */
  longitude?: number
  /** 详细地址 */
  address?: string
}

/**
 * 用户社交统计信息
 */
export interface UserStats {
  /** 粉丝数 */
  followers: number
  /** 关注数 */
  following: number
  /** 好友数 */
  friends: number
  /** 发布需求数 */
  needsPosted: number
  /** 获得点赞数 */
  likesReceived: number
}

/**
 * 用户会员信息
 */
export interface UserMembership {
  /** 会员等级 */
  level: MembershipLevel
  /** 会员状态 */
  status: MembershipStatus
  /** 开始日期 */
  startDate: string
  /** 结束日期 */
  endDate: string
  /** 是否自动续费 */
  autoRenew: boolean
}

/**
 * 实名认证信息
 */
export interface UserVerification {
  /** 是否已实名认证 */
  isVerified: boolean
  /** 认证时间 */
  verifiedAt?: string
  /** 认证方式 */
  method: 'face_recognition'
  /** 真实姓名（加密存储） */
  realName?: string
  /** 身份证号（加密存储） */
  idCard?: string
}

/**
 * 用户信息
 */
export interface User {
  /** 用户唯一ID */
  id: string
  /** 手机号（唯一） */
  phone: string
  /** 用户名 */
  username: string
  /** 昵称 */
  nickname: string
  /** 头像URL */
  avatar: string
  /** 邮箱（可选） */
  email?: string

  /** 个人资料 */
  /** 性别 */
  gender?: Gender
  /** 生日 */
  birthday?: string
  /** 个人简介 */
  bio?: string

  /** 位置信息 */
  location: UserLocation

  /** 社交信息 */
  stats: UserStats

  /** 会员信息 */
  membership: UserMembership

  /** 实名认证 */
  verification: UserVerification

  /** 账户状态 */
  status: AccountStatus
  /** 用户角色 */
  role: UserRole

  /** 时间信息 */
  /** 注册时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
  /** 最后登录时间 */
  lastLoginAt: string
}

/**
 * 用户简略信息（用于列表展示）
 */
export interface UserSummary {
  id: string
  username: string
  nickname: string
  avatar: string
  isVip: boolean
  isVerified: boolean
  location: {
    city: string
    province: string
  }
}

/**
 * 用户登录请求
 */
export interface LoginRequest {
  phone: string
  code: string
}

/**
 * 用户注册请求
 */
export interface RegisterRequest {
  phone: string
  code: string
  username: string
}

/**
 * 发送验证码请求
 */
export interface SendCodeRequest {
  phone: string
}

/**
 * 更新用户资料请求
 */
export interface UpdateProfileRequest {
  username?: string
  nickname?: string
  avatar?: string
  email?: string
  gender?: Gender
  birthday?: string
  bio?: string
  location?: Partial<UserLocation>
}

/**
 * 实名认证请求
 */
export interface VerifyIdentityRequest {
  faceImage: File | string
  idCardFront?: File | string
  idCardBack?: File | string
}

// 导入会员相关类型（避免循环依赖）
import type { MembershipLevel, MembershipStatus } from './membership'