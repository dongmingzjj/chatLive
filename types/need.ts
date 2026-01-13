/**
 * 需求相关类型定义
 */

/**
 * 需求分类
 */
export type NeedCategory = 'tech' | 'life' | 'study' | 'entertainment'

/**
 * 需求分类映射
 */
export const NEED_CATEGORY_MAP: Record<NeedCategory, string> = {
  tech: '技术交流',
  life: '生活分享',
  study: '学习互助',
  entertainment: '娱乐休闲',
}

/**
 * 需求状态
 */
export type NeedStatus = 'active' | 'closed' | 'deleted' | 'pending'

/**
 * 需求位置信息
 */
export interface NeedLocation {
  /** 纬度 */
  latitude: number
  /** 经度 */
  longitude: number
  /** 城市 */
  city: string
  /** 省份 */
  province: string
  /** 详细地址 */
  address: string
  /** 位置精度（米） */
  accuracy?: number
}

/**
 * 需求作者信息
 */
export interface NeedAuthor {
  /** 作者ID */
  id: string
  /** 作者名称 */
  name: string
  /** 作者头像 */
  avatar: string
  /** 是否VIP */
  isVip: boolean
  /** 是否实名认证 */
  isVerified: boolean
}

/**
 * 需求统计信息
 */
export interface NeedStats {
  /** 点赞数 */
  likes: number
  /** 评论数 */
  comments: number
  /** 浏览数 */
  views: number
  /** 收藏数 */
  favorites: number
  /** 分享数 */
  shares: number
}

/**
 * 需求信息
 */
export interface Need {
  /** 需求ID */
  id: number
  /** 标题 */
  title: string
  /** 描述 */
  description: string
  /** 分类 */
  category: string
  /** 标签 */
  tags: string[]
  /** 作者信息 */
  author: NeedAuthor
  /** 统计信息 */
  stats: NeedStats
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
  /** 卡片高度（用于布局） */
  height?: string
  /** 位置信息 */
  location?: NeedLocation
  /** 距离（米） */
  distance?: number
  /** 需求状态 */
  status: NeedStatus
  /** 是否置顶 */
  isPinned: boolean
}

/**
 * 需求简略信息（用于列表展示）
 */
export interface NeedSummary {
  id: number
  title: string
  category: string
  tags: string[]
  author: {
    id: string
    name: string
    avatar: string
    isVip: boolean
  }
  stats: {
    likes: number
    comments: number
  }
  createdAt: string
  location?: {
    city: string
    province: string
  }
}

/**
 * 创建需求请求
 */
export interface CreateNeedRequest {
  /** 标题 */
  title: string
  /** 描述 */
  description: string
  /** 分类 */
  category: string
  /** 标签 */
  tags: string[]
  /** 位置信息 */
  location?: NeedLocation
}

/**
 * 更新需求请求
 */
export interface UpdateNeedRequest {
  /** 标题 */
  title?: string
  /** 描述 */
  description?: string
  /** 分类 */
  category?: string
  /** 标签 */
  tags?: string[]
  /** 位置信息 */
  location?: NeedLocation
  /** 需求状态 */
  status?: NeedStatus
}

/**
 * 需求筛选条件
 */
export interface NeedFilter {
  /** 搜索关键词 */
  keyword?: string
  /** 分类 */
  category?: string
  /** 标签 */
  tags?: string[]
  /** 是否仅显示VIP */
  showVipOnly?: boolean
  /** 是否仅显示已认证用户 */
  showVerifiedOnly?: boolean
  /** 排序方式 */
  sortBy?: 'latest' | 'popular' | 'vip' | 'nearest'
  /** 位置范围（米） */
  radius?: number
  /** 中心点经纬度 */
  center?: {
    latitude: number
    longitude: number
  }
}

/**
 * 需求分页响应
 */
export interface NeedPaginatedResponse {
  /** 需求列表 */
  items: Need[]
  /** 总数 */
  total: number
  /** 当前页 */
  page: number
  /** 每页数量 */
  pageSize: number
  /** 是否有下一页 */
  hasNext: boolean
}

/**
 * 需求评论
 */
export interface NeedComment {
  /** 评论ID */
  id: number
  /** 需求ID */
  needId: number
  /** 评论者ID */
  userId: string
  /** 评论者名称 */
  userName: string
  /** 评论者头像 */
  userAvatar: string
  /** 评论内容 */
  content: string
  /** 父评论ID（用于回复） */
  parentId?: number
  /** 点赞数 */
  likes: number
  /** 创建时间 */
  createdAt: string
  /** 是否已点赞 */
  isLiked?: boolean
}

/**
 * 创建评论请求
 */
export interface CreateCommentRequest {
  /** 需求ID */
  needId: number
  /** 评论内容 */
  content: string
  /** 父评论ID（用于回复） */
  parentId?: number
}