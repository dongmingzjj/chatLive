/**
 * VIP权限中间件
 * 保护需要VIP会员的页面
 */
export default defineNuxtRouteMiddleware((to, from) => {
  const { isLoggedIn, isVip } = useAuth()

  // 需要VIP的页面列表
  const vipRoutes = ['/vip', '/my-needs']

  // 如果访问需要VIP的页面但不是VIP，重定向到会员中心
  if (vipRoutes.includes(to.path) && isLoggedIn.value && !isVip.value) {
    // 显示提示
    alert('此功能需要VIP会员权限')
    return navigateTo('/vip')
  }

  // 如果未登录访问VIP页面，重定向到登录页
  if (vipRoutes.includes(to.path) && !isLoggedIn.value) {
    return navigateTo('/login')
  }
})