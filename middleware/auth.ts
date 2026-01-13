/**
 * 认证中间件
 * 保护需要登录的页面
 */
export default defineNuxtRouteMiddleware((to, from) => {
  const { isLoggedIn } = useAuth()

  // 需要登录的页面列表
  const protectedRoutes = ['/profile', '/my-needs', '/settings']

  // 如果访问受保护的页面但未登录，重定向到登录页
  if (protectedRoutes.includes(to.path) && !isLoggedIn.value) {
    return navigateTo('/login')
  }

  // 如果已登录访问登录/注册页，重定向到首页
  if ((to.path === '/login' || to.path === '/register') && isLoggedIn.value) {
    return navigateTo('/')
  }
})