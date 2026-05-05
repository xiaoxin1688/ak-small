<template>
	<view class="core-tool">
    <view class="core-top">
      <view class="core-text" >
        <text>{{$t("核心")}}</text>
        <text style="color:red ">{{$t("工具")}}</text>
      </view>
      <view class="core-text core-search">
        {{$t("官方核心 一键探索")}}
      </view>
    </view>
    <view class="core-button">
      <view class="core-1 core-view">
          <view>
            <image class="core-image" src="../../../static/images/core-1.png"></image>

          </view>
        <text class="core1-text">{{$t("群主计划")}} </text>
      </view>
      <view class="core-2 core-view" >
        <view>
          <image class="core-image" src="../../../static/images/core-2.png"></image>

        </view>
        <text class="core1-text">{{$t("品牌大使")}}</text>
      </view>
      <view class="core-3 core-view">
        <view>
          <image class="core-image" src="../../../static/images/core-3.png"></image>

        </view>
        <text class="core1-text">{{$t("探索会员")}}</text>
      </view>
      <view class="core-4 core-view">
        <view>
          <image class="core-image" src="../../../static/images/core-4.png"></image>

        </view>
        <text class="core1-text">{{$t("成长会员")}}</text>
      </view >
      <view class="core-5 core-view">
        <view>
          <image class="core-image" src="../../../static/images/core-5.png"></image>

        </view>
        <text class="core1-text">{{$t("卓越会员")}}</text>
      </view>
    </view>

	</view>
</template>

<script>
	export default {

		data() {
			return {

			}
		},
		computed: {

		},
		mounted() {

		},
    onLoad() {

    },
	}
</script>

<style lang="scss" scoped>
  .core-tool{

    border-radius: 4px;
    display: grid;
    font-family: YEFONTAoYeHei;
    background: linear-gradient(180deg, #F7E5E0 0%, #FFFFFF 100%);
    position: relative;
    margin: 10px 10px 0 10px;
    padding-bottom: 10px;
    .core-top{
      display: flex;

      font-weight: 700;
      font-style: italic;
      font-size: 15px;
      line-height: 100%;
      margin: 10px 10px 10px 0;
      padding: 10px 10px 10px 0;
      text-align: center;

      .core-text{
       margin-left: 10px;
      }
      .core-search{
        border-radius: 8px;
        padding: 0 12px;
        gap: 10px;
        background: #FFFFFF80;
        font-size: 8px;
        color:#F63F17;
      ;
      }
    }
    .core-button{
      display: flex; /* 启用 Flexbox 布局 */
      flex-wrap: wrap; /* 允许子元素换行 */
      justify-content: space-between; /* 子元素之间的间隔平均分布 */
      align-items: center; /* 垂直居中对齐 */
      padding: 3px; /* 内边距 */
      .core-view{
        flex: 1; /* 每个子元素占据相同的空间 */
        text-align: center; /* 文本居中 */
        margin: 2px; /* 外边距，提供间隔 */
        padding: 5px; /* 内边距 */

        border-radius: 10px; /* 圆角边框，可选 */
        height: 80%;
        width: 18%;
        view{
          //position: relative;
          bottom:30px
        }
      }
      image{
        width: 37px;
        height: 37px;

      }
      .core-1{
        background-color:#FFD9D0 ;
      }
      .core-2{
        background-color: #E3DEFA
      }
      .core-3{
        background-color: #BEF0FF;
      }
      .core-4{
        background-color: #67DFD8;
      }
      .core-5{
        background-color: #FEDDA4;
      }
      .core-image {
        position: relative; /* 设置相对定位 */
        bottom: 22px;
      }
      .core1-text{
        position: relative;
        //font-weight: bold; /* 设置文本为粗体 */
        font-size: 8px;
        border-radius: 8px;
        //padding: 2px 3px;
        gap: 10px;
        background: #FFFFFF80;
        bottom: 20px;
        padding: 2px 5px;

      }
    }
  }

</style>
