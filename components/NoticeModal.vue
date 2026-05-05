<template>
  <view v-if="is_show" class="mask">
    <view class="modal">
      <!-- 背景 -->
      <image class="bg" src="/static/images/bg-notice-modal.png" mode="widthFix"></image>



      <!-- 内容区 -->
      <view class="content">
        <!-- 顶部 logo + 标题 -->
        <view class="title header">
          <image class="logo" v-if="site_name==='cheet'" src="/static/images/cheeta.png"></image>
          <image class="logo" v-else src="/static/images/marteapp.png"></image>
          <text class="app-name" v-if="site_name==='cheet'">Cheetah Max Mall</text>
          <text class="app-name" v-else>Marte Mall</text>
        </view>
        <!-- 一级标题 -->
        <view class="title">
          <view class="title-bar"></view>
          <text class="title-text">{{$t("公告")}}</text>
        </view>

        <!-- 正文 -->
        <view class="text">
         
         {{info.content }}
        </view>

        <!-- 底部按钮 -->
        <view class="footer">
          <button class="btn cancel" @click="cancel">{{$t("退出")}}</button>
          <button class="btn confirm" @click="confirm">{{$t("确认")}}</button>
        </view>
      </view>

    </view>
  </view>
</template>

<script>
import { SITE_NAME } from '@/config/app';
import {noticeApi} from "@/api/user";

export default {
  name: "TosModal",
  props: {
    show: { type: Boolean, default: false }
  },
  data(){
    return {
      is_show :this.show,
      site_name:SITE_NAME,
      info:[]
    }
  },
  created() {
     // this.is_show= true;
    this.getInfo()
  },
  methods: {

    getInfo(){
      let that = this
      noticeApi().then(res=>{
        if(res.data.content){
          that.info = res.data
          that.is_show=true
        }
      })
    },
    cancel() {
      this.is_show=false
      //this.$emit("cancel")
    },
    confirm() {
      if(this.info.link_url){
        uni.reLaunch({url:this.info.link_url});
      }else{
        this.is_show=false
      }

    }
  }
}
</script>

<style scoped>
.mask {
  opacity: 1;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}
.modal {
  width: 650rpx;
  position: relative;
  text-align: center;
}
.bg {
  width: 100%;
  border-radius: 24rpx;
}
.header {

  display: flex;
  align-items: center;

}
.logo {
  width: 60rpx;
  height: 60rpx;
  border-radius: 12rpx;
  margin-right: 10rpx;
}
.app-name {
  font-weight: 600;
  font-size: 30rpx;
}
.content {
  position: absolute;
  top: 100rpx;
  left: 0;
  right: 0;
  padding: 0 40rpx;
}
.title {
  display: flex;
  margin-bottom: 20rpx;
}
.title-bar {
  width: 6rpx;
  height: 36rpx;
  background-color: #ff7a00;
  border-radius: 3rpx;
  margin-right: 10rpx;
}
.title-text {
  font-size: 34rpx;
  font-weight: 600;
}
.text {
  height: 300px;
  color: #666;
  font-size: 28rpx;
  line-height: 44rpx;
  text-align: left;
  margin: 20rpx 0;

  /* 👇 以下三行是重点！ */
  max-height: 300rpx;      /* 限制最大高度 */
  overflow-y: auto;        /* 超出内容纵向滚动 */
  -webkit-overflow-scrolling: touch; /* iOS 惯性滚动 */
}
.highlight {
  color: #ff6a00;
}
.footer {
  display: flex;
  justify-content: space-around;
}
.btn {
  width: 200rpx;
  height: 60rpx;
  line-height: 60rpx;
  border-radius: 50rpx;
  font-size: 30rpx;
}
.cancel {
  background: #f6f6f6;
  color: #999;
}
.confirm {
  background: linear-gradient(90deg, #ff7a00, #ff4b00);
  color: #fff;
}
</style>
