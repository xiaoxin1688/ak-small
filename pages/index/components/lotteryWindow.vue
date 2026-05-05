<template>
  <view class="modal" v-if="isDialogVisible" >
    <view class="modal-content" >

      <view class="header">

      </view>
      <view class="lottery-hand" ></view>
      <view class="lottery-arrow">

      </view>
      <view class="wheel" >
        <view class="lottery-round" :style="{ transform: `rotate(${rotate}deg)` }" >

        </view>


      </view>
      <view class="dialog-button" @click="jump" :class="{ 'heart-beat': isHeartBeat }"></view>
      <!-- 关闭按钮 -->
      <text class="close iconfont icon-ic_close1" @click="posterImageClose"></text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {

      isHeartBeat: true, // 控制心跳动画是否开启
      rotate: 0, // 转盘旋转角度
      isDialogVisible: false, // 控制弹框是否显示
      intervalId: null, // 定时器ID
    };
  },
  mounted() {

    if(this.$Cache.get('is_lottery_switch')){
      this.checkAndShowPopup();
      this.startAutoRotate();
    }
  },
  beforeDestroy() {
    // 页面销毁前停止自动旋转
    this.stopAutoRotate();
  },
  methods: {
    posterImageClose(){
      this.isDialogVisible = false;
    },
    jump(){
      uni.navigateTo({
        url:"/pages/goods/lottery/grids/index?type=1"
      })
    },
    startAutoRotate() {
      // 每次旋转的速度（每秒旋转的度数）
      const speed = 360; // 每秒旋转360度
      // 更新旋转角度
      this.intervalId = setInterval(() => {
        this.rotate += speed / 300; // 每秒更新60次，每次旋转6度
      }, 80); // 1000ms / 60 ≈ 16.67ms
    },
    stopAutoRotate() {
      // 停止自动旋转
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    },
    // 检查是否已经弹过今天的弹框
    checkAndShowPopup() {

      const lastPopupDate = uni.getStorageSync('lastPopupDate');
      const today = this.formatDate(new Date());

      if (lastPopupDate === today) {
        // 如果没有弹过今天的弹框
        this.isDialogVisible=false;

      } else {

        this.isDialogVisible=true;
      }
      uni.setStorageSync('lastPopupDate', today); // 更新时间戳
    },
    // 格式化日期为 YYYY-MM-DD
    formatDate(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    closeDialog() {
      this.isDialogVisible = false; // 关闭弹框
    },
  }
}
</script>

<style>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000;
}

.modal-content {
  position: relative;
  width: 100%;
  height: 960rpx;
  max-width: 85%;
  max-height: 90vh;
}

/* 通用元素样式 */
.header {
  position: absolute;
  top: 0;
  width: 100%;
  height: 200rpx;
  background-image: url("../../../static/images/lottery/lottery_title.png");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center top;
}

.lottery-hand {
  background-image: url("../../goods/static/lottery-hand.png");
  position: absolute;
  top: 15%;
  right: 0%;
  width: 180rpx;
  height: 240rpx;
  background-size: contain;
  background-repeat: no-repeat;
  z-index: 0;
}

.wheel {
  background-image: url("../../goods/static/round-out.png");
  position: absolute;
  top: 18%;
  width: 100%;
  height: 540rpx;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.lottery-round {
  background-image: url("../../goods/static/round-in.png");
  position: absolute;
  top: 12%;
  left: 18%;
  width: 64%;
  height: 76%;
  transition: transform 0.3s ease;
  background-size: contain;
  background-repeat: no-repeat;
}

.lottery-arrow {
  background-image: url("../../goods/static/lottery-btn.png");
  position: absolute;
  top: 41%;
  left: 50%;
  transform: translateX(-50%);
  width: 86rpx;
  height: 100rpx;
  background-size: contain;
  background-repeat: no-repeat;
  z-index: 2;
}

.dialog-button {
  background-image: url("../../goods/static/lottery-m-btn.png");
  position: absolute;
  bottom: 12%;
  left: 50%;
  transform: translateX(-50%);
  width: 420rpx;
  height: 180rpx;
  background-size: contain;
  background-repeat: no-repeat;
}
.close{
  position: absolute;
  left:50%;
  bottom:20rpx;
  transform: translateX(-50%);
  color: #fff;
  font-size:50rpx;

}
/* 动画优化 */
.heart-beat {
  animation: heart-beat 1s infinite ease-in-out;
  transform-origin: center;
}

@keyframes heart-beat {
  0%, 100% { transform: translateX(-50%) scale(1); }
  50% { transform: translateX(-50%) scale(1.1); }
}

/* 响应式适配 */
@media screen and (max-height: 680px) {
  .modal-content {
    max-height: 95vh;
  }

  //.lottery-hand {
  //  top: 10%;
  //  width: 190rpx;
  //  height: 210rpx;
  //}

  .lottery-arrow {
  //  top: 52%;
  }
}

@media screen and (max-width: 360px) {
  .modal-content {
    transform: scale(0.9);
  }
}

/* 横屏适配 */
@media screen and (orientation: landscape) {
  .modal-content {
    transform: scale(0.8);
  }
}
</style>
