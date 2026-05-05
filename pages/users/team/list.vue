<template>
  <view class="container">
    <view class="header-top">
      <image src="../static/team-arrow.png" @tap="goarrow()"></image>
      <view class="text">{{$t("推广大使")}}</view>
      <view class="arrow-right-image">
      </view>
    </view>
    <!-- 搜索栏 -->
    <view class="search-bar">
      <image src="../static/search.png"></image>
      <input type="text" v-model="keyword" :placeholder="$t('搜索合伙人')" />
      <button class="search-button" @click="onSearch">{{$t("搜索")}}</button>

    </view>

    <!-- 选项卡 -->
    <view class="tabs">
      <view class="tab-button "    :class="{ active: currentTab === 'direct' }"
            @click="switchTab('direct')">
        {{$t("非群主成员")}}
      </view>
      <view class="tab-button " :class="{ active: currentTab === 'group' }"   @click="switchTab('group')">
        {{$t("群主成员")}}
      </view>
    </view>

    <!-- 成员列表 -->
    <view class="member-list">
      <view class="title">
            <view class="title-item">{{$t("到期天数")}}</view>
            <view class="title-item">{{$t("推荐人数")}}</view>
            <view class="title-item">{{$t("筛选日期")}}</view>
      </view>
      <scroll-view
          v-if="recordList.length"
          scroll-y="true"
          @scrolltolower="loadMore"
          :style="{ height: scrollHeight + 'px' }"
      >
      <view class="member-item" v-for="(item, index) in recordList" :key="index">
        <view class="member-info">
          <image class="avatar" :src="item.avatar"></image>
          <view class="member-details">
            <text class="name">{{$t("昵称")}}:{{ item.nickname }}</text>
            <text class="name">{{$t("账号")}}: {{ item.account }} </text>
            <text class="name">{{ $t('成员数') }}:  {{item.spread_conut ? item.spread_conut : 0}} {{ $t('人') }} </text>
            <text class="name">{{ $t('是否群主') }}: {{item.is_group ? $t("是") :$t("否") }}</text>
            <text class="name" v-if="item.overdue_time">{{ $t('到期时间') }}: {{item.overdue_time }}</text>

          </view>
        </view>
        <view style="padding: 0 20px">
          <button class="amount" style="color: #1A90FE" v-show="item.spread_conut>0" @click="viewNextMember(item.uid)">{{$t("查看")}}</button>
          <text class="amount"> {{ item.level_name }}</text>

        </view>
      </view>
      </scroll-view>
      <view v-if="recordList.length == 0">
        <emptyPage :title="$t('暂无数据～')"></emptyPage>
      </view>
    </view>



    <member-dialog
        :visible="showDialog"
        :scrollHeight="400"
        :uid="uid"
        :isover="isover"
        @cancel="showDialog=false"
        @confirm="handleConfirm"
    ></member-dialog>
  </view>
</template>
<script>
import {spreadPeople} from "@/api/user";
import {
  toLogin
} from '@/libs/login.js';
import {
  mapGetters
} from "vuex";
import emptyPage from "@/components/emptyPage.vue";
import MemberDialog from './next.vue'
export default {
  components: {emptyPage,MemberDialog},
  data() {
    return {
      showDialog: false,
      scrollHeight: 0, // 滚动容器的高度
      currentTab: 'direct', // 默认激活直属团队
      isover:0, //1.未过期 2.即将过期 3.已过期
      pathtype:0,
      total: 0,
      page: 1,
      limit: 5,
      keyword: '',
      sort: '',
      grade: 0,
      memberid:0,
      isAuto: false, //没有授权的不会自动授权
      isShowAuth: false, //是否隐藏授权
      start: 0,
      stop: 0,
      count:0,
      price:0,
      recordList:[],
      showMore: true, // 是否显示“加载更多”
      uid:0,

    };
  },
  computed: mapGetters(['isLogin']),
  onLoad(options) {

    if(options.isover){
      this.isover = options.isover

    }
    if(options.memberid){
      this.memberid = options.memberid
      this.pathtype = options.pathtype
      this.currentTab = "group";
    }
    if (this.isLogin) {
      this.getList()

    } else {
      toLogin();
    }
    // 设置滚动容器的高度
    this.scrollHeight = uni.getSystemInfoSync().windowHeight;
  },

  methods: {
    viewNextMember(uid){
      this.uid=uid;
      this.showDialog=true;
    },
    handleConfirm() {
      this.showDialog = false;
    },
    onSearch(){
      this.onCommGetList()
    },
    goarrow(){
      uni.navigateTo({
        url: '/pages/users/team/index' // 替换为你的目标页面路径s
      });
    },
    // 加载更多数据的方法
    loadMore() {
      this.getList();
    },
    switchTab(tab) {
      this.currentTab = tab;
      if(tab==="direct"){
        this.pathtype= 0;
      }else{
         this.pathtype=1;
      }
      this.onCommGetList()
    },
    onCommGetList(){
      this.page=1
      this.recordList=[]
      this.getList();
    },
    getList(){

      let that = this;
      let page = that.page;
      let limit = that.limit;
      let recordList = that.recordList;
      let recordListNew = [];
      if (this.loading) return;
      spreadPeople({
        start: this.start,
        stop: this.stop,
        pathtype:this.pathtype,
        page: this.page,
        limit: this.limit,
        keyword: this.keyword,
        grade: this.grade,
        sort: this.sort,
        isover:this.isover,
        memberid:this.memberid,
      }).then(res => {
         if(res.data && res.data.list.length){
           let len = res.data.list.length;
           let recordListData = res.data.list;
           recordListNew = recordList.concat(recordListData);
           that.count = res.data.count;
           that.status = limit > len;
           that.page = page + 1;
           that.$set(that, 'recordList', recordListNew);

           this.loading = false;
         }else{
           this.showMore = false;
         }

      });
    }
  }

};
</script>
<style scoped lang="scss">
.container {

  background-color: #FF4100;
}
.header-top {

  height: 100rpx;
  justify-content: space-between;
  padding: 30rpx;
  display: flex;
  line-height: 60rpx;
  image {
    width: 48rpx;
    height: 48rpx;

  }
  .text{
    font-style: normal;
    font-weight: 600;
    color: #FFFFFF;
  }
  .arrow-right-image {
    width: 64rpx;
    height: 64rpx;
  }
}
.search-bar {
  display: flex;
  align-items: center;
  background-color: #fff;
  padding: 10rpx;
  border-radius: 40rpx;
  margin: 40rpx;
  padding-left: 30rpx;
  image{
    width: 28rpx;
    height: 32rpx;
  }
}

.search-bar input {
  flex: 1;
  border: none;
  padding-left: 10rpx;
  font-size: 26rpx;
}

.search-button {
  background-color: #FF4100;
  color: #fff;
  border: none;
  padding: 10rpx 20px;
  border-radius: 40rpx;
  width: 160rpx;
  font-size: 26rpx;
}

.tabs {
  display: flex;
  justify-content: space-around;
  margin-bottom: 40rpx;
}

.tab-button {
  flex: 1;
  text-align: center;
  padding: 30rpx;
  border-radius: 10rpx;
  margin-right: 10rpx;
  color: #ebaeae;
  position: relative; /* 相对定位，用于放置底部线条 */
}

.tab-button.active {
  color: #FFFFFF;
}
.tab-button.active::after {
  content: '';
  position: absolute;
  left: 130rpx;
  bottom: 0;
  right: 140rpx;
  height: 4px; /* 线条高度 */
  background-color: #fff; /* 线条颜色 */
}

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
  font-size: 20rpx;
  color: #666;
  margin: 4rpx 0;
  position: relative;
  left: 60rpx;
}
</style>
