/**
 * API响应类型定义
 */

/**
 * API响应状态码
 */
export enum ApiResponseCode {
  /** 成功 */
  SUCCESS = 0,
  /** 请求参数错误 */
  BAD_REQUEST = 400,
  /** 未授权 */
  UNAUTHORIZED = 401,
  /** 禁止访问 */
  FORBIDDEN = 403,
  /** 资源不存在 */
  NOT_FOUND = 404,
  /** 请求方法不允许 */
  METHOD_NOT_ALLOWED = 405,
  /** 请求超时 */
  REQUEST_TIMEOUT = 408,
  /** 服务器内部错误 */
  INTERNAL_ERROR = 500,
  /** 服务不可用 */
  SERVICE_UNAVAILABLE = 503,
  /** 验证码错误 */
  INVALID_CODE = 1001,
  /** 验证码已过期 */
  CODE_EXPIRED = 1002,
  /** 验证码发送过于频繁 */
  CODE_TOO_FREQUENT = 1003,
  /** 用户不存在 */
  USER_NOT_FOUND = 2001,
  /** 用户已存在 */
  USER_ALREADY_EXISTS = 2002,
  /** 用户已被禁用 */
  USER_BANNED = 2003,
  /** 密码错误 */
  INVALID_PASSWORD = 2004,
  /** Token无效 */
  INVALID_TOKEN = 2005,
  /** Token已过期 */
  TOKEN_EXPIRED = 2006,
  /** 权限不足 */
  PERMISSION_DENIED = 3001,
  /** 会员已过期 */
  MEMBERSHIP_EXPIRED = 4001,
  /** 余额不足 */
  INSUFFICIENT_BALANCE = 4002,
  /** 支付失败 */
  PAYMENT_FAILED = 4003,
  /** 需求不存在 */
  NEED_NOT_FOUND = 5001,
  /** 需求已关闭 */
  NEED_CLOSED = 5002,
  /** 需求已删除 */
  NEED_DELETED = 5003,
}

/**
 * 通用API响应
 */
export interface ApiResponse<T = any> {
  /** 响应码 */
  code: ApiResponseCode
  /** 响应消息 */
  message: string
  /** 响应数据 */
  data: T
  /** 时间戳 */
  timestamp: number
}

/**
 * 分页参数
 */
export interface PaginationParams {
  /** 当前页 */
  page: number
  /** 每页数量 */
  pageSize: number
}

/**
 * 分页响应
 */
export interface PaginatedResponse<T> {
  /** 数据列表 */
  items: T[]
  /** 总数 */
  total: number
  /** 当前页 */
  page: number
  /** 每页数量 */
  pageSize: number
  /** 总页数 */
  totalPages: number
  /** 是否有下一页 */
  hasNext: boolean
  /** 是否有上一页 */
  hasPrev: boolean
}

/**
 * 文件上传响应
 */
export interface UploadResponse {
  /** 文件URL */
  url: string
  /** 文件名 */
  filename: string
  /** 文件大小（字节） */
  size: number
  /** 文件类型 */
  mimeType: string
}

/**
 * 验证码响应
 */
export interface SendCodeResponse {
  /** 是否成功 */
  success: boolean
  /** 剩余秒数 */
  remainingSeconds: number
}

/**
 * 登录响应
 */
export interface LoginResponse {
  /** 访问令牌 */
  accessToken: string
  /** 刷新令牌 */
  refreshToken: string
  /** 令牌类型 */
  tokenType: string
  /** 过期时间（秒） */
  expiresIn: number
  /** 用户信息 */
  user: {
    id: string
    username: string
    nickname: string
    avatar: string
    phone: string
    isVip: boolean
    isVerified: boolean
  }
}

/**
 * 刷新令牌响应
 */
export interface RefreshTokenResponse {
  /** 新的访问令牌 */
  accessToken: string
  /** 新的刷新令牌 */
  refreshToken: string
  /** 令牌类型 */
  tokenType: string
  /** 过期时间（秒） */
  expiresIn: number
}

/**
 * 支付响应
 */
export interface PaymentResponse {
  /** 支付订单ID */
  orderId: string
  /** 支付方式 */
  paymentMethod: string
  /** 支付金额（分） */
  amount: number
  /** 支付状态 */
  status: 'pending' | 'success' | 'failed' | 'cancelled'
  /** 支付URL（用于跳转支付） */
  paymentUrl?: string
  /** 二维码（用于扫码支付） */
  qrCode?: string
  /** 过期时间 */
  expiresAt: string
}

/**
 * 错误响应
 */
export interface ErrorResponse {
  /** 错误码 */
  code: ApiResponseCode
  /** 错误消息 */
  message: string
  /** 错误详情 */
  details?: Record<string, any>
  /** 时间戳 */
  timestamp: number
  /** 请求路径 */
  path?: string
}

/**
 * 成功响应构造函数
 */
export function createSuccessResponse<T>(data: T, message: string = '操作成功'): ApiResponse<T> {
  return {
    code: ApiResponseCode.SUCCESS,
    message,
    data,
    timestamp: Date.now(),
  }
}

/**
 * 错误响应构造函数
 */
export function createErrorResponse(
  code: ApiResponseCode,
  message: string,
  details?: Record<string, any>
): ErrorResponse {
  return {
    code,
    message,
    details,
    timestamp: Date.now(),
  }
}