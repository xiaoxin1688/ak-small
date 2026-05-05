<template>
  <view class="container">
    <view class="header-container">
      <!-- #ifdef H5 -->
      <view class="header-top" >
        <image style="width:64rpx;height: 64rpx " src="../static/team-arrow.png" @tap="goarrow()"></image>
        <view class="text">{{$t('团队管理')}}</view>
        <view class="arrow-right-image">
        </view>
      </view>
      <!-- #endif -->
      <view class="header-name">
        <view class="name">
          Hi， {{ userInfo.nickname }}
        </view>
        <view class="level">
          <image class="level-image" style="width: 24rpx;height: 24rpx" src="../static/Vector.png">

          </image>
          <text class="level-text">
            {{ userInfo.level_name }}
          </text>

        </view>
      </view>
      <view class="team-container">
        <view class="card" style="background: url('../static/bg-recommend.png') no-repeat;
  background-size: cover;">
          <view class="header ">
            <image class="icon" src="../static/icon-5.png" style="width: 40rpx;height: 40rpx"></image>
            <text>{{$t('推广人数')}}</text>
            <image class="arrow-image" src="../static/arrow-1.png"  @click="jump(1)"></image>
          </view>
          <view class="number1">
           <text>
             {{spreadmember}}
           </text>
          </view>
        </view>
        <view class="card" >
          <view class="header-1" style="background: linear-gradient(180deg, #FAEBE2 0%, #FFDFDC 100%);margin-bottom: 10px;">
            <view class="header-content">
              <image class="icon" src="../static/icon-1.png" style="width: 40rpx;height: 40rpx"></image>
              <text>{{$t('群成员数')}}</text>
              <image class="arrow-image" src="../static/arrow-1.png"  @click="jump(1)"></image>
            </view>
            <view class="heard-num">
              <text class="number"> {{groupmember}}</text>
            </view>
          </view>
          <view class="header-1" style="background: url('../static/bg-group.png') no-repeat;
  background-size: cover;">
            <view class="header-content">
              <image class="icon" src="../static/icon-2.png" style="width: 40rpx;height: 40rpx"></image>
              <text style="padding: 0 60rpx">{{$t('分群数')}}</text>
              <image  class="arrow-image" src="../static/arrow-1.png"  @click="jump(1)"></image>
            </view>
            <view class="heard-num">
              <text class="number">{{groupnumber}}</text>
            </view>
          </view>
        </view>
        <view class="card" style=" background: url('../static/bg-click.png') no-repeat;
        background-size: cover;">
          <view class="header">
            <image class="icon" src="../static/icon-4.png" style="width: 40rpx;height: 40rpx"></image>
            <text>{{$t('即将到期')}}</text>
            <image class="arrow-image" src="../static/arrow-1.png" @click="jump(2)"></image>
          </view>
          <view class="heard-num">
            <text class="number">{{abexmember}}/{{abexgroupmember }}</text>
          </view>
        </view>
        <view class="card" style="background: url('../static/bg-timeout.png') no-repeat;
  background-size: cover;">
          <view class="header">
            <image class="icon" src="../static/icon-3.png" style="width: 40rpx;height: 40rpx"></image>
            <text>  {{$t('已到期')}} </text>
            <image class="arrow-image" src="../static/arrow-1.png" @click="jump(3)"></image>
          </view>
          <view class="heard-num">
            <text class="number">{{exmember}}/{{exgroupmember }} </text>
          </view>

        </view>
      </view>
    </view>

    <view class="team-group">
      <view
          class="group"
          :class="{ on: currentTab === 'direct' }"
          @click="switchTab('direct')"
      >
        {{$t('直属团队')}}
      </view>
      <view
          class="group"
          :class="{ on: currentTab === 'group' }"
          @click="switchTab('group')"
      >
        {{$t('群团队')}}
      </view>
    </view>
    <view class="data-container">
      <view style="display: flex;margin-bottom: 20rpx">
        <view class="split" ></view>
        <text class="title">
          {{$t('数据信息')}}
        </text>
      </view>
      <view  v-if="is_member_show" class="card" v-for="(item,key) in groupdata" :key="key">
        <view class="title">{{ key }}</view>
        <view class="info">
          <text>{{$t('总人数')}}</text>
          <text class="num">{{ item.sumgruopmember }}</text>
        </view>
        <view class="info">
          <text>{{$t('本月新增')}}</text>
          <text class="num">{{ item.sumgruopmembertomonth }}</text>
        </view>
        <view class="info">
          <text>{{$t('今日新增')}}</text>
          <text class="num">{{ item.sumgruopmembertoday }}</text>
        </view>
        <view class="arrow">
          <image style="width: 24rpx;height: 24rpx;" src="../static/card-arrow.png" @click="jump(item.id,1)"></image>
        </view>
      </view>
      <view v-if="is_group_show" class="card" v-for="(item,key) in memberdata" :key="key">
        <view class="title">{{ key }}</view>
        <view class="info">
          <text>{{$t('总人数')}}</text>
          <text class="num">{{ item.summember }}</text>
        </view>
        <view class="info">
          <text>{{$t('本月新增')}}</text>
          <text class="num">{{ item.summemberstomonth }}</text>
        </view>
        <view class="info">
          <text>{{$t('今日新增')}}</text>
          <text class="num">{{ item.summemberstoday }}</text>
        </view>
        <view class="arrow">
          <image style="width: 24rpx;height: 24rpx;" src="../static/card-arrow.png" @click="jump(item.id,1)"></image>
        </view>
      </view>
    </view>
  </view>


</template>

<script>

import {userInfo, spreadPeople} from "@/api/user";
import {
  toLogin
} from '@/libs/login.js';
import {
  mapGetters
} from "vuex";
export default {
  components: {},
  data() {
    return {
      currentTab: 'direct', // 默认激活直属团队
      spreadmember:0,
      groupmember:0,
      groupnumber:0,
      exmember:0,
      exgroupmember :0,
      abexmember:0,
      abexgroupmember :0,
      groupdata:[],
      memberdata:[],
      is_group_show:1,
      is_member_show:0,

      pathtype:0,
      total: 0,
      totalLevel: 0,
      threeTotal: 0,
      teamCount: 0,
      page: 1,
      limit: 20,
      keyword: '',
      sort: '',
      grade: 0,
      status: false,
      isAuto: false, //没有授权的不会自动授权
      isShowAuth: false, //是否隐藏授权
      start: 0,
      stop: 0,
      count:0,
      price:0,
      brokerageLevel:0,
      sum:1,
      userInfo:[]
    };
  },
  computed: mapGetters(['isLogin']),
  onLoad() {
    if (this.isLogin) {
      this.getList()
      this.getUserInfo();
    } else {
      toLogin();
    }

  },
  methods: {
    goarrow(){

      uni.reLaunch({
        url: '/pages/user/index' // 替换为你的目标页面路径s
      });
    },
    jump(obj,index=0){
       if(index){
         uni.navigateTo({
           url: '/pages/users/team/list?memberid='+obj+"&pathtype=1" // 替换为你的目标页面路径
         });s
       }else{
         uni.navigateTo({
           url: '/pages/users/team/list?isover='+obj // 替换为你的目标页面路径
         });
       }


    },
    getUserInfo(){
      userInfo().then(res=>{
        this.userInfo = res.data
      })
    },
    switchTab(tab) {
      this.currentTab = tab;
      if(tab==="direct"){
        this.is_group_show=1;
        this.is_member_show=0;
      }else{
        this.is_group_show=0;
        this.is_member_show=1;
      }
    },
    getList(){
      let that = this;
      if (this.status === true) return;
      spreadPeople({
        start: this.start,
        stop: this.stop,
        pathtype:this.pathtype,
        page: this.page,
        limit: this.limit,
        keyword: this.keyword,
        grade: this.grade,
        sort: this.sort,
        sum:this.sum
      }).then(res => {
        that.spreadmember = res.data.spreadmember //
        that.groupmember = res.data.groupmember
        that.groupnumber = res.data.groupnumber
        that.exmember = res.data.exmember
        that.exgroupmember = res.data.exgroupmember
        that.abexmember = res.data.abexmember
        that.abexgroupmember = res.data.abexgroupmember
        that.groupdata = res.data.groupdata
        that.memberdata = res.data.memberdata

      });
    }

  }

};
</script>

<style lang="scss" scoped>
.container {

  font-family: 'PingFang SC';
}

.header-container{
  background-image: url('../static/team.jpg');
  background-size: cover; /* 使背景图覆盖整个容器 */
  background-repeat: no-repeat; /* 防止背景图重复 */
  transition: background-color 0.5s; /* 平滑过渡背景颜色变化 */
}
.header-top {

  height: 96rpx;
  justify-content: space-between;
  padding: 16rpx 32rpx;
  display: flex;
  line-height: 70rpx;
  font-size: 36rpx;
  //image {
  //  width: 64rpx;
  //  height: 64rpx;
  //
  //}
  .text{

    font-style: normal;
    font-weight: 600;
    color: #000000;
  }
  .arrow-right-image {
    width: 64rpx;
    height: 64rpx;
  }
}
.header-name{
  display: flex;
  left: calc(50% - 343px/2);
  //background: #FFFFFF;
  //box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.03);
  border-radius: 32rpx;
  margin: 10rpx 0;
  height: 80rpx;
  padding: 20rpx 30rpx;
  text-align: center;


}
.level{
  /* Rectangle 20 */
  //width: 260rpx;
  padding: 20rpx;
  background: linear-gradient(90deg, #F4DEAF 0%, #D0A15B 100%);
  border-radius: 20px;
  display: flex; /* 使用 flex 布局 */
  align-items: center; /* 垂直居中 */
  justify-content: flex-start; /* 水平起始对齐 */
  text-align: center;



}
.level-text {
  font-size: 26rpx; /* 设置文字大小 */
}
.level-image {
  margin-right: 20rpx; /* 为图片设置右边距 */

}

.team-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  padding: 10rpx;
  .header text{
    font-size: 28rpx;
  }
  .card {
    width: 45%;
    margin-bottom: 20rpx;
    //background-color: #f0f0f0;
    border-radius: 20rpx;
    overflow: hidden;
    //box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

    .number1{
      position: relative;
      font-size: 48rpx;
      top: 100rpx;
      //left: 40rpx;
      color: #000000;
      font-weight: 700;
      text-align: center;
    }
    .heard-num{
      padding: 0 20rpx;
      text-align: center;
    }


  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding:20rpx;
    color: #000000B2;
  ;
    //background-color: #f5a623; /* 默认橙色背景 */
    border-radius: 10px 10px 0 0;

    image{
      width: 24rpx;
      height: 24rpx;

    }
  }

  .header-1 {
    //display: flex;
    flex-direction: column; /* 使子元素垂直排列 */
    align-items: flex-start; /* 使内容靠左对齐 */
      //margin-bottom: 10px;
    color: #000000B2;
    background-color: #f5a623; /* 橙色背景 */
    padding: 10px;
    border-radius: 5px;
    background-size: cover; /* 确保背景图覆盖整个容器 */
    background-position: center; /* 确保背景图居中 */

  }
  .header-content {
    display: flex;
    align-items: center; /* 垂直居中对齐 */
    margin-bottom: 5px; /* 与数字之间的间距 */

    //image{
    //  width: 24rpx;
    //  height: 24rpx;
    //
    //}
    text{
      padding: 0 16rpx;
    }
  }

  .icon {
    margin-right: 5px;

  }

  .number {
    font-weight: 700;
    font-size: 14px;
    //color: #666; /* 较淡的颜色 */
  }

}


.data-container {
  margin: 20rpx;
  border-radius: 16px;
  background: #FFFFFF;
  flex-wrap: wrap;
  justify-content: space-around;
  padding: 30rpx;
  .split{
    width: 8rpx;
    height: 32rpx;
    border-radius: 4rpx;
    background: #FF4100;
  }
  .title {
    font-weight: 500;
    font-size: 26rpx;
    line-height: 100%;
    letter-spacing: 0;
    text-transform: uppercase;
    padding: 2rpx 10rpx;

  }
  .card {
    display: flex;
    width: 100%;
    height: 100rpx;
    background-color: #fff;
    //border-radius: 8px;
    margin-bottom: 20px;
    .title{
      color: #F63F17;
      padding: 40rpx 0;
      width: 144rpx;
      height: 120rpx;
      border-radius: 8rpx;
      background: linear-gradient(180deg, #FAEBE2 0%, #FFDFDC 100%);
      font-family: PingFang SC;
      font-weight: 400;
      font-size: 20rpx;
      line-height: 40rpx;
      letter-spacing: 0;
      text-transform: uppercase;
      text-align: center;

    }
    .arrow{
      width: 60rpx;
      position: relative;
      top:20rpx;
    }
  }
  .info {
    display: flex;
    align-items: center;
    flex-direction: column;
    padding: 12rpx 32rpx;

    .num{
      font-weight: 700;
      font-size: 24rpx;
      line-height: 60rpx;
      color:  #000000;

    }
  }

  .info text {

    margin: 6rpx 0;
    font-weight: 400;
    font-size: 24rpx;
    line-height: 100%;
    text-transform: capitalize;
    color: #999999;

  }
}






.team-group {
  //width: 680rpx;
  display: flex;
  left: calc(50% - 343px/2);
  background: #FFFFFF;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.03);
  border-radius: 32rpx;
  margin: 20rpx;
  height: 78rpx;
  padding: 4rpx;
  text-align: center;

}
.group {
  //width: 340rpx;
  width: 50%;
  height: 70rpx;
  gap: 8px;
  border-radius: 18px;
  padding: 8px 16px;

}

.on {
  background: #F63F17;
  color: #FFFFFF;
}
.arrow-image{
  width: 24rpx;
  height: 24rpx;
}
</style>
