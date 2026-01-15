<template>
  <div class="relative w-full h-[600px] md:h-[700px] lg:h-[800px] rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800">
    <ClientOnly>
      <div ref="mapContainer" class="w-full h-full min-h-[600px]"></div>
    </ClientOnly>

    <!-- 地图控制面板 -->
    <div class="absolute top-4 right-4 z-[1000] bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 space-y-3 max-w-xs">
      <div class="flex items-center justify-between">
        <div class="text-sm font-semibold text-gray-700 dark:text-gray-300">地图筛选</div>
        <button
          @click="resetFilters"
          class="text-xs text-blue-500 hover:text-blue-600 transition-colors"
        >
          重置
        </button>
      </div>

      <!-- 分类筛选 -->
      <div>
        <label class="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">分类</label>
        <select v-model="mapFilters.category" class="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option value="">所有分类</option>
          <option value="技术交流">技术交流</option>
          <option value="生活分享">生活分享</option>
          <option value="学习互助">学习互助</option>
          <option value="娱乐休闲">娱乐休闲</option>
        </select>
      </div>

      <!-- VIP筛选 -->
      <div>
        <label class="flex items-center space-x-2 cursor-pointer">
          <input
            v-model="mapFilters.showVipOnly"
            type="checkbox"
            class="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
          />
          <span class="text-sm text-gray-700 dark:text-gray-300">仅显示VIP</span>
        </label>
      </div>

      <!-- 聚合开关 -->
      <div>
        <label class="flex items-center space-x-2 cursor-pointer">
          <input
            v-model="useCluster"
            type="checkbox"
            class="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
          />
          <span class="text-sm text-gray-700 dark:text-gray-300">标记聚合</span>
        </label>
      </div>

      <!-- 按钮组 -->
      <div class="space-y-2 pt-2 border-t border-gray-200 dark:border-gray-700">
        <button
          @click="fitBounds"
          class="w-full px-3 py-2 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
        >
          适应所有标记
        </button>
        <button
          @click="locateUser"
          class="w-full px-3 py-2 text-sm bg-green-500 hover:bg-green-600 text-white rounded-md transition-colors"
        >
          定位到我的位置
        </button>
      </div>

      <!-- 统计信息 -->
      <div class="pt-2 border-t border-gray-200 dark:border-gray-700">
        <div class="text-xs text-gray-500 dark:text-gray-400">
          显示 {{ mapFilteredNeeds.length }} / {{ props.needs.length }} 个需求
        </div>
      </div>
    </div>

    <!-- 需求列表侧边栏 (仅在 view 模式显示) -->
    <div v-if="mode === 'view'" class="absolute bottom-4 left-4 z-[1000] bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 max-w-sm max-h-80 overflow-y-auto">
      <div class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">附近需求</div>
      <div class="space-y-2">
        <div
          v-for="need in mapFilteredNeeds.slice(0, 5)"
          :key="need.id"
          @click="focusOnNeed(need)"
          class="p-2 bg-gray-50 dark:bg-gray-700 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
        >
          <div class="flex items-start space-x-2">
            <span class="text-lg">{{ need.author.avatar }}</span>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-medium text-gray-800 dark:text-white truncate">
                {{ need.title }}
              </div>
              <div class="text-xs text-gray-500 dark:text-gray-400">
                {{ need.location?.city }} · {{ need.category }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="mapFilteredNeeds.length === 0" class="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
        暂无符合条件的需求
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Need } from '~/types/need'

// 只在客户端加载 Leaflet 相关模块
const isClient = ref(false)

// 动态导入 Leaflet 相关模块
let L: any = null

interface Props {
  needs: Need[]
  filteredNeeds: Need[]
  mode?: 'view' | 'select'
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'view'
})

// 定义 emit
const emit = defineEmits<{
  'location-selected': [location: any]
}>()

const mapContainer = ref<HTMLElement | null>(null)
const map = ref<L.Map | null>(null)
const markers = ref<L.Marker[]>([])
const markerClusterGroup = ref<any>(null)
const useCluster = ref(true)

// 地图筛选器
const mapFilters = ref({
  category: '',
  showVipOnly: false
})

// 地图筛选后的需求
const mapFilteredNeeds = computed(() => {
  let result = props.filteredNeeds

  // 分类筛选
  if (mapFilters.value.category) {
    result = result.filter(need => need.category === mapFilters.value.category)
  }

  // VIP筛选
  if (mapFilters.value.showVipOnly) {
    result = result.filter(need => need.author.isVip)
  }

  return result
})

// 修复 Leaflet 默认图标问题
const fixLeafletIcons = () => {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  })
}

// 初始化地图
  const initMap = () => {
    if (!mapContainer.value || !L) return

    fixLeafletIcons()

    // 创建地图实例，中心设置在中国
    map.value = L.map(mapContainer.value, {
      center: [35.8617, 104.1954],
      zoom: 4,
      zoomControl: true,
    })

    // 添加地图图层（使用高德地图瓦片）
    L.tileLayer('https://webrd01.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
      attribution: '&copy; 高德地图',
      maxZoom: 19,
    }).addTo(map.value)

    // 添加标记
    updateMarkers()
  }
// 创建自定义图标
const createCustomIcon = (need: Need) => {
  const isVip = need.author.isVip
  const color = isVip ? '#FFD700' : '#3B82F6'

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
      ">
        ${need.author.avatar}
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  })
}

// 创建弹窗内容
const createPopupContent = (need: Need) => {
  return `
    <div style="min-width: 250px; padding: 8px;">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 24px;">${need.author.avatar}</span>
        <div>
          <div style="font-weight: 600; font-size: 14px;">
            ${need.author.name}
            ${need.author.isVip ? '<span style="color: #FFD700;">VIP</span>' : ''}
            ${need.author.isVerified ? '<span style="color: #10B981;">✓</span>' : ''}
          </div>
          <div style="font-size: 12px; color: #666;">${need.createdAt}</div>
        </div>
      </div>
      <h3 style="font-weight: 600; font-size: 16px; margin: 8px 0;">${need.title}</h3>
      <p style="font-size: 13px; color: #666; margin: 8px 0; line-height: 1.5;">${need.description}</p>
      <div style="display: flex; gap: 4px; flex-wrap: wrap; margin: 8px 0;">
        ${need.tags.map(tag => `<span style="background: #E5E7EB; padding: 2px 8px; border-radius: 4px; font-size: 11px;">${tag}</span>`).join('')}
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px; padding-top: 8px; border-top: 1px solid #E5E7EB;">
        <span style="background: #DBEAFE; color: #1E40AF; padding: 2px 8px; border-radius: 4px; font-size: 11px;">${need.category}</span>
        <div style="display: flex; gap: 12px; font-size: 12px;">
          <span>❤️ ${need.stats.likes}</span>
          <span>💬 ${need.stats.comments}</span>
        </div>
      </div>
      ${need.location ? `
        <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #E5E7EB; font-size: 12px; color: #666;">
          📍 ${need.location.province} ${need.location.city} ${need.location.address}
        </div>
      ` : ''}
    </div>
  `
}

// 更新标记
  const updateMarkers = () => {
    if (!map.value || !L) return

    // 清除现有标记
    markers.value.forEach(marker => marker.remove())
    markers.value = []

    // 清除聚合组
    if (markerClusterGroup.value) {
      map.value.removeLayer(markerClusterGroup.value)
      markerClusterGroup.value = null
    }

    // 创建新标记
    const newMarkers: any[] = []
    mapFilteredNeeds.value.forEach(need => {
      if (need.location?.latitude && need.location?.longitude) {
        const marker = L.marker([need.location.latitude, need.location.longitude], {
          icon: createCustomIcon(need),
        })

        marker.bindPopup(createPopupContent(need), {
          maxWidth: 300,
          className: 'custom-popup',
        })

        newMarkers.push(marker)
      }
    })

    // 根据是否使用聚合来添加标记
    if (useCluster.value && newMarkers.length > 0 && L.markerClusterGroup) {
      markerClusterGroup.value = L.markerClusterGroup({
        showCoverageOnHover: false,
        zoomToBoundsOnClick: true,
        spiderfyOnMaxZoom: true,
        removeOutsideVisibleBounds: true,
        animate: true,
        animateAddingMarkers: true,
        maxClusterRadius: 80,
        spiderLegPolylineOptions: {
          weight: 1.5,
          color: '#3B82F6',
          opacity: 0.5
        },
        iconCreateFunction: (cluster: any) => {
          const count = cluster.getChildCount()
          return L.divIcon({
            className: 'custom-cluster-icon',
            html: `
              <div style="
                background: linear-gradient(135deg, #3B82F6, #1E40AF);
                width: ${Math.min(40 + Math.log(count) * 10, 80)}px;
                height: ${Math.min(40 + Math.log(count) * 10, 80)}px;
                border-radius: 50%;
                border: 3px solid white;
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: ${Math.min(12 + Math.log(count) * 2, 18)}px;
              ">
                ${count}
              </div>
            `,
            iconSize: [50, 50],
            iconAnchor: [25, 25],
          })
        }
      })

    newMarkers.forEach(marker => markerClusterGroup.value.addLayer(marker))
    map.value.addLayer(markerClusterGroup.value)
  } else {
    newMarkers.forEach(marker => {
      marker.addTo(map.value!)
      markers.value.push(marker)
    })
  }

  // 如果有标记，自动适应边界
  if (newMarkers.length > 0) {
    fitBounds()
  }
}

// 适应所有标记的边界
const fitBounds = () => {
  if (!map.value) return

  if (useCluster.value && markerClusterGroup.value) {
    map.value.fitBounds(markerClusterGroup.value.getBounds(), { padding: [50, 50] })
  } else if (markers.value.length > 0) {
    const group = L.featureGroup(markers.value)
    map.value.fitBounds(group.getBounds(), { padding: [50, 50] })
  }
}

// 定位到用户位置
const locateUser = () => {
  if (!map.value) return

  map.value.locate({
    setView: true,
    maxZoom: 16,
    timeout: 10000, // 10秒超时
    enableHighAccuracy: true,
    maximumAge: 0
  })

  map.value.once('locationfound', (e: any) => {
    const radius = e.accuracy / 2

    L.marker(e.latlng, {
      icon: L.divIcon({
        className: 'user-location-marker',
        html: `
          <div style="
            background: #EF4444;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
          ">
            📍
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
      })
    })
      .addTo(map.value!)
      .bindPopup('您在这里')
      .openPopup()

    L.circle(e.latlng, radius, {
      color: '#EF4444',
      fillColor: '#EF4444',
      fillOpacity: 0.1
    })
      .addTo(map.value!)
  })

  map.value.once('locationerror', (e: any) => {
    let message = '无法获取您的位置'
    if (e.code === 1) {
      message = '请允许浏览器访问您的位置'
    } else if (e.code === 2) {
      message = '无法获取位置信息，请检查您的网络连接'
    } else if (e.code === 3) {
      message = '获取位置超时，请重试'
    }
    toast.error(message + ': ' + e.message)
  })
}

// 聚焦到特定需求
const focusOnNeed = (need: Need) => {
  if (!map.value || !need.location?.latitude || !need.location?.longitude) return

  map.value.setView([need.location.latitude, need.location.longitude], 12)

  // 找到对应的标记并打开弹窗
  if (useCluster.value && markerClusterGroup.value) {
    markerClusterGroup.value.eachLayer((layer: any) => {
      const markerLatLng = layer.getLatLng()
      if (markerLatLng.lat === need.location.latitude && markerLatLng.lng === need.location.longitude) {
        layer.openPopup()
      }
    })
  } else {
    markers.value.forEach(marker => {
      const markerLatLng = marker.getLatLng()
      if (markerLatLng.lat === need.location.latitude && markerLatLng.lng === need.location.longitude) {
        marker.openPopup()
      }
    })
  }
}

// 重置筛选器
const resetFilters = () => {
  mapFilters.value = {
    category: '',
    showVipOnly: false
  }
}

// 监听筛选条件变化
watch([() => mapFilters.value.category, () => mapFilters.value.showVipOnly], () => {
  updateMarkers()
})

// 监听聚合开关变化
watch(useCluster, () => {
  updateMarkers()
})

// 监听 filteredNeeds 变化
watch(() => props.filteredNeeds, () => {
  updateMarkers()
}, { deep: true })

// 组件挂载时初始化地图
onMounted(async () => {
  console.log('NeedMap 组件已挂载')

  // 动态导入 Leaflet 相关模块
  if (process.client) {
    try {
      const leaflet = await import('leaflet')
      L = leaflet.default || leaflet

      await import('leaflet/dist/leaflet.css')
      await import('leaflet.markercluster/dist/MarkerCluster.css')
      await import('leaflet.markercluster/dist/MarkerCluster.Default.css')

      // Leaflet MarkerCluster 会自动扩展 L 对象
      await import('leaflet.markercluster')

      console.log('Leaflet 模块已加载')

      isClient.value = true

      // 初始化地图
      nextTick(() => {
        console.log('开始初始化地图')
        initMap()
      })
    } catch (error) {
      console.error('加载 Leaflet 模块失败:', error)
    }
  }
})

// 组件卸载时清理
onUnmounted(() => {
  if (map.value) {
    map.value.remove()
    map.value = null
  }
})
</script>

<style scoped>
/* 地图容器样式 */
:deep(.leaflet-container) {
  width: 100%;
  height: 100%;
  background: #e5e5e5;
}

/* 自定义弹窗样式 */
:deep(.custom-popup .leaflet-popup-content-wrapper) {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

:deep(.custom-popup .leaflet-popup-content) {
  margin: 0;
}

/* 自定义标记动画 */
:deep(.custom-marker) {
  animation: markerBounce 0.5s ease-out;
}

@keyframes markerBounce {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* 自定义聚合标记样式 */
:deep(.custom-cluster-icon) {
  animation: clusterPulse 2s ease-in-out infinite;
}

@keyframes clusterPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
</style>