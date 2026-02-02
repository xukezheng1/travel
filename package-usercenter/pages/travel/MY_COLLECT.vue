<template>
  <view class="my-collect-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="left" @click="goBack">
        <text class="iconfont icon-back">返回</text>
      </view>
      <view class="title">我的收藏</view>
      <view class="right"></view>
    </view>

    <!-- 内容区域 -->
    <scroll-view 
      class="travel-list" 
      scroll-y 
      refresher-enabled 
      :refresher-triggered="refreshing"
      @refresherrefresh="refreshList"
      @scrolltolower="loadMore"
    >
      <!-- 游记列表 -->
      <view v-if="travelList.length > 0" class="travel-items">
        <view 
          v-for="(item, index) in travelList" 
          :key="item.id" 
          class="travel-item"
          @click="navigateToDetail(item.id)"
        >
          <!-- 游记内容 -->
          <view class="travel-content">
            <view class="user-info">
              <image class="avatar" :src="item.userAvatar" mode="aspectFill"></image>
              <text class="nickname">{{item.userNickname}}</text>
            </view>
            
            <text class="travel-text">{{item.content}}</text>
            
            <!-- 游记图片 -->
            <view class="travel-images" v-if="item.image" @click.stop="previewImages(item.image)">
              <view class="image-grid" :class="getImageGridClass(item.image)">
                <image v-for="(url, imgIndex) in item.image.split(',')" 
                       :key="imgIndex" 
                       :src="url" 
                       mode="aspectFill">
                </image>
              </view>
            </view>
            
            <!-- 互动信息 -->
            <view class="travel-meta">
              <view class="meta-item">
                <text class="meta-icon iconfont icon-view"></text>
                <text class="meta-count">{{item.views || 0}}</text>
              </view>
              <view class="meta-item">
                <text class="meta-icon iconfont icon-icon"></text>
                <text class="meta-count">{{item.likes || 0}}</text>
              </view>
              <view class="meta-item favorite">
                <text class="meta-icon iconfont icon-shoucang"></text>
                <text class="meta-count">{{item.favorites || 0}}</text>
              </view>
              <text class="meta-time">{{formatTime(item.createdAt)}}</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 空状态 -->
      <view v-else-if="!loading" class="empty-state">
        <image class="empty-image" src="/static/images/empty.png" mode="aspectFit"></image>
        <text class="empty-text">暂无收藏的游记哦~</text>
        <button class="browse-btn" @click="navigateToDiscover">去看看</button>
      </view>
      
      <!-- 加载中 -->
      <view v-if="loading && !refreshing" class="loading">
        <text class="loading-text">加载中...</text>
      </view>
      
      <!-- 没有更多数据 -->
      <view v-if="!hasMoreData && travelList.length > 0" class="no-more">
        <text class="no-more-text">没有更多数据了</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getFavoritedTravelList } from '@/api/travel'

// 响应式数据
const travelList = ref([])
const loading = ref(false)
const refreshing = ref(false)
const hasMoreData = ref(true)
const currentUser = ref(null)
const params = ref({
  page: 0,
  size: 10
})

// 初始化用户信息
const initUserInfo = () => {
  try {
    const userInfo = uni.getStorageSync('userInfo')
    if (userInfo) {
      currentUser.value = userInfo
    } else {
      uni.showToast({
        title: '请先登录',
        icon: 'none'
      })
      setTimeout(() => {
        uni.navigateBack()
      }, 1500)
    }
  } catch (err) {
    console.error('获取用户信息失败:', err)
  }
}

// 格式化时间
const formatTime = (timeStr) => {
  const date = new Date(timeStr)
  const now = new Date()
  const diff = now - date
  
  // 一小时内
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000)
    return `${minutes}分钟前`
  }
  
  // 一天内
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000)
    return `${hours}小时前`
  }
  
  // 一周内
  if (diff < 604800000) {
    const days = Math.floor(diff / 86400000)
    return `${days}天前`
  }
  
  // 显示日期
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

// 获取收藏游记列表
const fetchFavoritedTravelList = async (loadMore = false) => {
  if (loading.value || !currentUser.value) return
  
  loading.value = true
  
  try {
    const userId = currentUser.value.id
    const currentParams = { 
      ...params.value, 
      userId: userId,
      currentUserId: userId 
    }
    
    const res = await getFavoritedTravelList(currentParams)
    
    if (res.code === 200) {
      if (loadMore) {
        travelList.value = [...travelList.value, ...res.data.content]
      } else {
        travelList.value = res.data.content
      }
      
      // 判断是否还有更多数据
      hasMoreData.value = !res.data.last
      
      console.log('收藏游记加载成功:', res.data)
    } else {
      uni.showToast({
        title: res.message || '获取收藏游记失败',
        icon: 'none'
      })
    }
  } catch (err) {
    console.error('获取收藏游记出错:', err)
    uni.showToast({
      title: '网络异常，请稍后重试',
      icon: 'none'
    })
  } finally {
    loading.value = false
    refreshing.value = false
  }
}

// 刷新列表
const refreshList = () => {
  refreshing.value = true
  params.value.page = 0
  fetchFavoritedTravelList()
}

// 加载更多
const loadMore = () => {
  if (!hasMoreData.value || loading.value) return
  
  params.value.page++
  fetchFavoritedTravelList(true)
}

// 跳转到游记详情页
const navigateToDetail = (id) => {
  uni.navigateTo({
    url: `/pages/discovery/travel-detail?id=${id}`
  })
}

// 返回上一页
const goBack = () => {
  uni.navigateBack()
}

// 跳转到发现页
const navigateToDiscover = () => {
  uni.switchTab({
    url: '/pages/discovery/index'
  })
}

// 预览图片
const previewImages = (imageStr) => {
  const urls = imageStr.split(',')
  uni.previewImage({
    urls,
    current: 0
  })
}

// 获取图片网格的类名
const getImageGridClass = (imageStr) => {
  const count = imageStr.split(',').length
  if (count === 1) return 'single'
  if (count === 2) return 'double'
  if (count === 3) return 'triple'
  if (count === 4) return 'quad'
  return 'multi'
}

// 页面加载时获取数据
onMounted(() => {
  initUserInfo()
  fetchFavoritedTravelList()
})
</script>

<style lang="scss" scoped>
.my-collect-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f5f5;
  
  .nav-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 44px;
    background-color: #fff;
    padding: 0 15px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 0;
    z-index: 100;
    
    .left {
      font-size: 16px;
    }
    
    .title {
      font-size: 18px;
      font-weight: bold;
    }
    
    .right {
      width: 50px;
    }
  }
  
  .travel-list {
    flex: 1;
    
    .travel-items {
      padding: 10px;
      
      .travel-item {
        margin-bottom: 15px;
        background-color: #fff;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        
        .travel-content {
          padding: 15px;
          
          .user-info {
            display: flex;
            align-items: center;
            margin-bottom: 10px;
            
            .avatar {
              width: 30px;
              height: 30px;
              border-radius: 50%;
              margin-right: 8px;
            }
            
            .nickname {
              font-size: 14px;
              color: #333;
              font-weight: bold;
            }
          }
          
          .travel-text {
            font-size: 16px;
            line-height: 1.5;
            margin-bottom: 10px;
            color: #333;
          }
          
          .travel-images {
            margin: 10px 0;
            
            .image-grid {
              display: grid;
              gap: 6px;
              
              &.single {
                grid-template-columns: 1fr;
                
                image {
                  height: 200px;
                }
              }
              
              &.double {
                grid-template-columns: repeat(2, 1fr);
                
                image {
                  height: 150px;
                }
              }
              
              &.triple {
                grid-template-columns: repeat(3, 1fr);
                
                image {
                  height: 120px;
                }
              }
              
              &.quad {
                grid-template-columns: repeat(2, 1fr);
                grid-template-rows: repeat(2, 1fr);
                
                image {
                  height: 120px;
                }
              }
              
              &.multi {
                grid-template-columns: repeat(3, 1fr);
                
                image {
                  height: 100px;
                }
              }
              
              image {
                width: 100%;
                object-fit: cover;
                border-radius: 4px;
              }
            }
          }
          
          .travel-meta {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            color: #999;
            font-size: 14px;
            
            .meta-item {
              display: flex;
              align-items: center;
              margin-right: 15px;
              
              &.favorite,
              &.favorite .meta-count {
                color: #ff6b6b;
              }
              
              .meta-icon {
                font-size: 32rpx;
                color: #999;
              }
              
              &.favorite .meta-icon {
                color: #ff6b6b;
              }
            }
            
            .meta-time {
              margin-left: auto;
              color: #999;
            }
          }
        }
      }
    }
    
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 50px 0;
      
      .empty-image {
        width: 120px;
        height: 120px;
        margin-bottom: 20px;
      }
      
      .empty-text {
        font-size: 16px;
        color: #999;
        margin-bottom: 20px;
      }
      
      .browse-btn {
        background-color: #007aff;
        color: #fff;
        border-radius: 20px;
        font-size: 16px;
        padding: 8px 20px;
      }
    }
    
    .loading {
      text-align: center;
      padding: 15px 0;
      
      .loading-text {
        color: #999;
        font-size: 14px;
      }
    }
    
    .no-more {
      text-align: center;
      padding: 15px 0;
      
      .no-more-text {
        color: #999;
        font-size: 14px;
      }
    }
  }
}
</style>
