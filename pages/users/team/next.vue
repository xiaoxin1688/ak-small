<template>
  <view v-if="visible" class="mask">
    <view class="dialog">
      <!-- 标题 -->
<!--      <view class="dialog-title">{{ title }}</view>-->

      <!-- 内容 -->
      <view class="member-list">
        <view class="title">
          <view class="title-item">{{$t("到期天数")}}</view>
          <view class="title-item">{{$t("推荐人数")}}</view>
          <view class="title-item">{{$t("筛选日期")}}</view>
        </view>

        <scroll-view
            v-if="recordList.length"
            scroll-y
            :style="{ height: scrollHeight + 'px' }"
            @scrolltolower="loadMore"
        >
          <view class="member-item" v-for="(item, index) in recordList" :key="index">
            <view class="member-info">
              <image class="avatar" :src="item.avatar"></image>
              <view class="member-details">
                <text class="name">{{$t("昵称")}}:{{ item.nickname }}</text>
                <text class="name">{{$t("账号")}}: {{ item.account }} </text>
<!--                <text class="name">{{ $t('成员数') }}:  {{item.spread_conut || 0}} {{ $t('人') }}</text>-->
                <text class="name">{{ $t('是否群主') }}: {{item.is_group ? $t("是") : $t("否") }}</text>
                <text class="name" v-if="item.overdue_time">{{ $t('到期时间') }}: {{item.overdue_time}}</text>
              </view>
            </view>
            <view style="padding: 0 20px">
              <text class="amount"> {{ item.level_name }}</text>
            </view>
          </view>

        </scroll-view>

        <view v-else>
          <empty-page :title="$t('暂无数据～')"></empty-page>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view class="dialog-footer">
        <view class="btn cancel" @click="cancel">{{$t("关闭")}}</view>
<!--        <view class="btn confirm" @click="confirm">{{$t("确定")}}</view>-->
      </view>
    </view>
  </view>
</template>

<script>
import {spreadPeople} from "@/api/user";

export default {
  name: "MemberDialog",
  props: {
    visible: Boolean,
    uid:{type:Number,default:0,},
    isover:{type:String,default:'',},
    title: { type: String, default: "会员列表" },
    scrollHeight: { type: Number, default: 300 } // 滚动高度，可传入
  },
  data(){
    return {
      recordList:[],
      pathtype:0,
      total1: 0,
      page1: 1,
      limit1: 5,
      keyword: '',
      sort: '',
      grade: 0,
      memberid:0,
      showMore: true, // 是否显示“加载更多”
    }
  },
  watch:{
    // 只要 uid 或 visible 改变，就会重新请求数据
    visible(val){
      if(val){

        this.page1=1;
        this.recordList=[]
        this.loadMore();
      }
    },

    // uid(){
    //   this.loadMore();
    // }
  },
  methods: {
    // 加载更多数据的方法
    loadMore() {
      this.getList();
    },
    cancel() {
      this.$emit('cancel');
    },
    getList(){
      let that = this;
      let page = that.page1;
      let limit = that.limit1;
      let recordList = that.recordList;
      let recordListNew = [];
      spreadPeople({
        start: this.start,
        stop: this.stop,
        pathtype:this.pathtype,
        page: this.page1,
        limit: this.limit1,
        keyword: this.keyword,
        grade: this.grade,
        sort: this.sort,
        isover:this.isover,
        memberid:this.memberid,
        uid:this.uid
      }).then(res => {
        if(res.data && res.data.list.length){
          let len = res.data.list.length;
          let recordListData = res.data.list;
          recordListNew = recordList.concat(recordListData);
          that.count1 = res.data.count;
          that.status = limit > len;
          that.page1 = page + 1;
          that.$set(that, 'recordList', recordListNew);
        }else{
          this.showMore = false;
        }

      });
    }

  }
};
</script>

<style>
.mask {
  opacity: 1;
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex; justify-content: center; align-items: center;
  z-index: 999;
}
.dialog {
  width: 90%;
  max-width: 600px;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
}
.dialog-title {
  text-align: center;
  font-weight: bold;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}
.dialog-footer {
  display: flex;
  border-top: 1px solid #eee;
}
.dialog-footer .btn {
  flex: 1;
  text-align: center;
  padding: 10px 0;
}
.dialog-footer .cancel { border-right: 1px solid #eee; color:#999; }
.dialog-footer .confirm { color:#007AFF; }
.member-list {
  background-color: #F5F5F5;
  padding: 10px;
  //border-radius: 5px;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  border-bottom: 4rpx solid #F5F5F5;
  .title{
    display: flex;
    justify-content: space-between; /* 子元素之间的间隔平均分布 */
    align-items: center; /* 垂直居中 */
    padding: 20rpx 0; /* 上下内边距 */
    font-size: 24rpx;
    .title-item {
      flex: 1; /* 每个子元素占据相同的空间 */
      text-align: center; /* 文本居中 */
      padding: 0 20rpx; /* 水平内边距 */
    }
  }
}

.member-item {
  display: flex;
  align-items: center;
  padding:20rpx;
  border: 4rpx solid #FFFFFF;
  background-color: #FFFFFF;
  margin: 20rpx 0;
  border-radius:16rpx;

}

.member-info{
  display: flex;
}
.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.member-details {
  flex: 1;
  display: grid;
}

.name {
  font-size: 20rpx;
  font-weight: bold;
  color: #666;
}

.role, .amount, .phone, .registered, .expired {
  font-size: 22rpx;
  color: #666;
  margin: 4rpx 0;
  position: relative;
  left: 60rpx;
}

</style>
