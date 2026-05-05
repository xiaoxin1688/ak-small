<template>
  <div class="promotion-page wrapper">

    <!-- Top Banner -->
    <section class="banner">
      <!-- #ifdef H5 -->
      <view class="bg-top" style="position: fixed; top: 6px; left: 6px; right: 0; z-index: 1000;">
        <view class="w-full bg-opacity">
          <view class="w-full flex-between-center">
            <text class="iconfont icon-ic_leftarrow fs-40 rounded-bg"  @tap="goPage('',3)"></text>
            <text class="fs-34 fw-500"></text>
            <text></text>
          </view>
        </view>
      </view>
      <!-- #endif -->


      <image src="../static/promotion/tostop.jpg">

      </image>
    </section>

    <!-- Brand and Rewards -->
    <section class="brand-rewards">
      <h3> <image src="../static/promotion/star.png" alt="left icon" class="icon-left" />
        Promotion Description
        <image src="../static/promotion/star.png"  alt="right icon" class="icon-right" />
      </h3>
      <div class="brand-card">

        <img
            :src="brandList[currentIndex].image"
            alt="GSA Logo"
            class="logo"
        />
        <div class="brand-info">
          <!--          <h3>Global Store Alliance</h3>-->
          <p>{{$t('佣金')}}  <baseMoney color='#e93323' :money="brokeragePrice" symbolSize="30" integerSize="48" decimalSize="30" weight ></baseMoney></p>

          <!--          <button class="submit-btn" @click="registerNow">Register Now</button>-->
        </div>

      </div>

      <div class="carousel-arrows">
        <span class="arrow left" @click="prevImage"><</span>
        <span class="arrow right" @click="nextImage">></span>
      </div>
    </section>

    <!-- Promotion Description -->
    <section class="promotion-description">

      <h3> <image src="../static/promotion/star.png" alt="left icon" class="icon-left" />
        {{$t('品牌推广描述')}}
        <image src="../static/promotion/star.png"  alt="right icon" class="icon-right" />
      </h3>
      <pre class="text-output">{{ shareContent }}</pre>
    </section>

    <!-- Upload Files -->
    <section class="upload-files">
      <h3> <image src="../static/promotion/star.png" alt="left icon" class="icon-left" />
        Upload Files
        <image src="../static/promotion/star.png"  alt="right icon" class="icon-right" />
      </h3>
      <view class="upload" style="display: flex; flex-direction: column; align-items: center;">

        <!-- 上传图片部分 -->
        <view class="pic-container" style="display: flex; align-items: center; justify-content: center;">
          <view>
            <view class="picEwm" v-if="qrcodeUrlW">
              <image :src="qrcodeUrlW" style="width: 100px; height: 100px;"></image>
              <text class="iconfont icon-guanbi1 fontcolor" @click="DelPicW" style="cursor: pointer; margin-top: 5px;"></text>
            </view>
            <view class="pictrue acea-row row-center-wrapper row-column" @click="uploadpic('W')" v-else>
              <text class="iconfont icon-icon25201"></text>
              <view>{{$t('上传图片')}}</view>
            </view>

          </view>

        </view>
        <view class="page-form">
          <view class="item acea-row row-between-wrapper">
            <input type="text" :placeholder="$t('任务链接')"   placeholder-class='placeholder' v-model="taskurl"/>
          </view>
        </view>

        <!-- 提交按钮 -->
        <view style="width: 100%; display: flex; justify-content: center; ">

          <button class="submit-btn" style="width: 70px;" @click="submit">{{$t('提交')}}</button>
        </view>
        <view style="padding: 5px 20px;    font-size: 10px;">
          <text>
            {{$t("请上传发布内容的截图和链接，注意：发布后不得删除，否则将扣除奖励")}}
          </text>
        </view>
      </view>
    </section>

    <!-- Promotion Record -->
    <section class="promotion-record">

      <h3> <image src="../static/promotion/star.png" alt="left icon" class="icon-left" />
        Promotion Record
        <image src="../static/promotion/star.png"  alt="right icon" class="icon-right" />
      </h3>
      <view v-for="(record, index) in tasklist" :key="index" class="record">
        <image :src="record.imgurl" alt="Logo 1" style="width: 40px;height: 40px"     @click="showImage = true" />
        <view v-if="record.status===0">{{$t('审核中')}}</view>
        <view v-if="record.status===1">{{$t('通过')}}</view>
        <view v-if="record.status===2">{{$t('拒绝')}}</view>
        <span>{{ record.addtime }}</span>
        <!-- 放大图片 -->
        <view v-if="showImage" class="overlay" @click="showImage = false">
          <img :src="record.imgurl" alt="Logo 1" class="enlarged-image" />
        </view>
      </view>
    </section>
  </div>
</template>

<script>
import {setVisit} from "@/api/user";
import {SITE_NAME} from '@/config/app';
export default {
  data() {
    return {
      site_name:SITE_NAME,
      currentIndex: 0,
      shareContent:'',
      publishLink: "",
      qrcodeUrlW: "", // 凭证图片地址
      taskurl:'',
      showImage: false,  // 控制是否显示放大后的图片
      brokeragePrice:0,
      brandList:[],
      tasklist:[],
    };
  },
  onLoad() {
    this.getBrand();
  },
  methods: {
    goPage(url, type){
      if(type == 1){
        uni.navigateTo({
          url
        })
      }else if(type == 3){
        this.$util.backPage();
      }
    },
    submit(){
      if(!this.qrcodeUrlW){
        uni.showToast({
          title: this.$t("请上传凭证"),
          icon: 'none'
        });
        return;
      }
      if(!this.taskurl){
        uni.showToast({
          title: this.$t("任务链接不为空"),
          icon: 'none'
        });
        return;
      }
      setVisit({
        type:4,
        imgurl:this.qrcodeUrlW,
        taskurl:this.taskurl
      }).then(() => {
        uni.showToast({
          title: this.$t("任务已提交等待管理人员审核"),
          icon: 'none'
        });
      }).catch((err) => {
        uni.showToast({
          title: err,
          icon: 'none'
        });
      });
    },
    prevImage() {
      this.currentIndex =
          (this.currentIndex - 1 + this.brandList.length) % this.brandList.length;
    },
    nextImage() {
      this.currentIndex =
          (this.currentIndex + 1) % this.brandList.length;
    },
    getBrand(){

      setVisit({
        type:3
      }).then((res) => {
        let data = res.data;
        if(data){
          this.brokeragePrice = data[0]? data[0].brokerage_pice:0;
          this.brandList = data.brandlist;
          this.tasklist = data.tasklist;
          this.shareContent = data.share_content
          this.shareRules = data.share_rules
        }
      });

      // getBrandList(this.where).then(res=>{
      //   this.brandList = res.data.list
      //   this.shareContent = res.data.share_content
      // });
    },
    DelPicW() {
      this.qrcodeUrlW = ""; // 删除凭证图片
    },
    uploadpic: function(type) {
      let that = this;
      that.$util.uploadImageOne('upload/image', function(res) {
        if (type === 'W') {
          that.qrcodeUrlW = res.data.url;
        } else {
          that.qrcodeUrlZ = res.data.url;
        }
      });
    },
    registerNow() {
      alert("Register Now clicked!");
    },
    handleFileUpload(event) {
      const file = event.target.files[0];
      console.log("Selected file:", file);
    },
    submitForm() {
      alert("Publish Link: " + this.publishLink);
    },
    editRecord(index) {
      alert("Edit record at index: " + index);
    },
    deleteRecord(index) {
      this.records.splice(index, 1);
    },
  },
};
</script>

<style scoped>
.promotion-page {
  font-family: Arial, sans-serif;
  color: #333;
  max-width: 800px;
  margin: 0 auto;
  background-color: #FFEAC0;
}
uni-image {
  width: 100%;
  height: 30vh;
  display: inline-block;
  overflow: hidden;
  position: relative;
}
.banner {
  //background: linear-gradient(to bottom, #ffcc00, #ff6600);
  //text-align: center;
  //padding: 20px;
  //color: #fff;
  width: 100%; /* 设置宽度 */
  //background-image: url('../static/promotion/heardbg.jpeg');
  background-size: cover; /* 让图片填满容器 */
  background-position: center; /* 居中显示 */
  background-repeat: no-repeat; /* 禁止重复 */
}
.logo {
  width: 100%;
  height: 50px;
  max-height: 100%;
  object-fit: contain;
  transition: opacity 0.3s ease;
}

.brand-rewards,
.promotion-description,
.upload-files,
.promotion-record {
  text-align: center;
  margin: 0px 10px;
  margin-bottom: 10px;
  padding: 5px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 5px solid #f9c255db;
}

.brand-card {
  margin-top: 10px;
  display: flex;
  align-items: center;
}

.brand-card .logo {
  width: 100px;
  margin-right: 20px;
}

.brand-card .brand-info {
  flex: 1;
}

button {
  background: #ff6600;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #e05500;
}

table {
  width: 100%;
  border-collapse: collapse;
}

table th,
table td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}

table th {
  background: #f9f9f9;
}

.record-image {
  width: 50px;
  height: auto;
}
.submit-btn{
  width: 100px;
  height: 25px;
  line-height: 25px;
  font-size: 12px;
  padding: 0 0 ;
}

.carousel-arrows {
  display: flex;
  justify-content: center;
  //margin-top: 10px;
}

.arrow {
  background: #f9c255db;
  color: #fff;
  //color: #211f1f;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 12px;
  display: flex
;
  justify-content: center;
  align-items: center;
  margin: 0px 20px;
  box-shadow: 0 0px 2px rgba(0, 0, 0, 0.1);
}

.arrow:hover {
  //background: #e05500;
}
.pictrue {
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  border:2px dashed #f9c255db;
  //padding: 10px;
  width: 120px;
  height: 80px;
  margin-top: 10px;
}
.wrapper .page-form .item {
  display: flex;
  align-items: center;
  margin: 5px;
  padding: 8px;
  background-color: #f5f5f5;
  border-radius: 45px;
  color: #FF7F50;

}
uni-input{
  width: 250px;
}
.text-output {
  white-space: pre-wrap;
  font-size: 8px;
  margin-top: 10px;
  font-family: 'Roboto', 'Open Sans', sans-serif;
  text-align: left;       /* 左对齐 */
  //text-indent: 2em;       /* 首行缩进 2 个字符宽 */
  border: 1px dashed #fff;
  padding: 5px 10px;
}
h3 {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ff4100;
}

h3 i, h3 img {
  width: 20px; /* 图标的大小 */
  height: auto;
  margin: 0 10px; /* 左右图标之间的间距 */
}

h3 i {
  font-size: 18px;
}

.icon-left, .icon-right {
  width: 20px; /* 图片图标的大小 */
  height: 20px;
}
.upload-records {
  margin-top: 20px;
}
.record {
  display: flex;
  justify-content: space-between;
  margin: 5px 0;
  height: 40px;
  line-height: 40px;
}
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7); /* 背景变暗 */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.enlarged-image {
  max-width: 90%;
  max-height: 90%;
  cursor: pointer;
}
.rounded-bg {
  background-color: rgba(255, 255, 255, 0.5); /* 白色透明背景 */
  border-radius: 50%; /* 圆形 */
  width: 30px; /* 设置宽度 */
  height: 30px; /* 设置高度 */
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #fff;
}
</style>
