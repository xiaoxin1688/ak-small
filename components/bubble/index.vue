<template>
  <view class="bubble" v-show="isShow" style="z-index: 99999999">
    <view  class="item">
      <view class="top"  :style="{ backgroundImage: `url(${imgHost}/statics/images/users/sign-bubble.png)`,color:color }">{{ times }}</view>
    </view>
  </view>
</template>

<script>
	import {HTTP_REQUEST_URL} from '@/config/app';
  import {doTaskApi} from "@/api/task";
	export default{
		props: {
      isShowBubble: {
				type: String|Boolean,
				default: false,
			},
			totalTimes:{
				type: Number|String,
				default: 0,
			},
      taskArr:{
        type: Object,
        default: null,
      },
      Color:{
        type: String,
        default: '',
      }
		},
		data(){
			return{
				imgHost:HTTP_REQUEST_URL,
        times:this.totalTimes,
        timer: null,
        taskForm: this.taskArr,
        isShow:this.isShowBubble,
        color:this.Color
			}
		},
    mounted() {
      if(this.isShowBubble){
        this.startCountdown();
      }

    },
    beforeDestroy() {
      this.clearTimer();
    },
		computed:{
			imgSrc(){
				return HTTP_REQUEST_URL + this.src
			}
		},
    methods:{
      startCountdown() {
        this.timer = setInterval(() => {
          if (this.times > 0) {
            this.times--;
          } else {

           this.doTask();
            this.clearTimer();
          //  this.$emit('countdown-finished'); // 倒计时结束时触发事件
          }
        }, 1000);
      },
      clearTimer() {
        if (this.timer) {
          clearInterval(this.timer);
          this.timer = null;
        }
      },
      doTask(){
        doTaskApi(this.taskForm).then(res=>{
          uni.showToast({
            title: "Success"
          });
          this.isShow=false;
        }).catch(res=>{
          uni.showToast({
            title: res
          });
          this.isShow=false;
        })
      },
    }
	}

</script>
<style lang="scss">
.bubble {
  font-weight: 500;
  font-size: 6px;
  line-height: 30rpx;
  color: #4851a3;
  position: fixed;
}

.item {
  position: absolute;
  white-space: nowrap;
  animation: kf 1.2s linear .8s infinite alternate;
}

.item-1 {
  top: 190rpx;
  right: 378rpx;
}

.item-2 {
  top: 150rpx;
  left: 396rpx;
}

.item-2 .top {
  width: 105rpx;
  height: 108rpx;
  line-height: 105rpx;
}

.item-3 {
  top: 46rpx;
  right: 312rpx;
}

.item-3 .top {
  width: 82rpx;
  height: 83rpx;
  line-height: 82rpx;
}

.item-4 {
  top: 24rpx;
  left: 318rpx;
}

.item-4 .top {
  width: 80rpx;
  height: 83rpx;
  line-height: 80rpx;
}

.top {
  width: 96rpx;
  height: 99rpx;
  //left: 50%; /* 添加 left: 50% */
  transform: translateX(-50%); /* 添加 transform: translateX(-50%) */
  margin-bottom: 4rpx; /* 保留 margin-bottom */
  background-repeat: no-repeat;
  background-size: 100% 100%;
  text-align: center;
  font-size: 32rpx;
  line-height: 96rpx;
  color: #333333;
  position: fixed;
  right: 6px;
  top: 46px;
}
</style>
