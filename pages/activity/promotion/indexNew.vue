<template>
  <view class="container">
<!--   s-->
  </view>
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
.container {
  /* 背景图像1 */


  /* 背景图像2 */
  background-image: url('../static/promotion/bg-promotion.jpg');
  background-image: url('../static/promotion/bg-header.jpg');

  /* 其他背景属性 */
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  background-attachment: fixed;

  height: 100vh; /* 设置容器高度为视口高度 */
  width: 100vw; /* 设置容器宽度为视口宽度 */
}
//.container{
//
//  /* 背景图像2 */
//  background-image: url('../static/promotion/bg-promotion.jpg'), url('../static/promotion/bg-header.jpg');
//
//  /* 其他背景属性 */
//  background-size: cover;
//  background-repeat: no-repeat;
//  background-position: center;
//  background-attachment: fixed;
//
//  height: 100vh; /* 设置容器高度为视口高度 */
//  width: 100vw; /* 设置容器宽度为视口宽度 */
//  //position: relative; /* 设置相对定位，创建层叠上下文 */
//  .header{
//  //  background-image: url('../static/promotion/bg-header.jpg'); /* 头部背景图像 */
//  //  background-size: cover;
//  //  background-repeat: no-repeat;
//  //  background-position: center;
//  //  opacity: 0.5; /* 设置背景图像的透明度 */
//  //  position: relative; /* 设置相对定位，确保背景图像在最上层 */
//  //  z-index: 10; /* 设置 z-index，确保头部背景图像在最上层 */
//  //  height: 400px; /* 设置头部高度 */
//  //  width: 100%; /* 设置头部宽度 */
//    .header-top {
//      height: 100rpx;
//      justify-content: space-between;
//      padding: 30rpx;
//      display: flex;
//      line-height: 60rpx;
//      image {
//        width: 48rpx;
//        height: 48rpx;
//
//      }
//      .text{
//        font-style: normal;
//        font-weight: 600;
//        color: #FFFFFF;
//      }
//      .arrow-right-image {
//        width: 64rpx;
//        height: 64rpx;
//      }
//    }
//  }
//}


</style>
