<script>
import dayjs from '@/plugin/dayjs/dayjs.min.js';

export default {
  name: "TreeItem",
  props: {
    item: {
      type: Object,
      required: true,
    },
  },
  filters: {
    // 格式化时间戳为日期格式
    dateFormat(value) {
      return dayjs(value * 1000).format('YYYY/MM/DD');
    },
  },
  data() {
    return {
      expanded: false, // 控制展开状态
    };
  },
  watch: {
    item: {
      deep: true,
      handler(newVal) {
        // 清空时收起节点
        if (!newVal || Object.keys(newVal).length === 0) {
          this.expanded = false;
        }
      },
    },
  },
  methods: {
    // 切换展开状态
    toggle() {
      if (this.item.udata) {
        this.expanded = !this.expanded;
      }
    },
  },
};
</script>

<template>
  <div class="tree-item-container">
    <div class="tree-item" @click="toggle">
      <!-- 显示当前项的信息 -->
      <span>{{ item.nickname }}</span>
      <span>{{ item.account||"" }}</span>
      <span>{{ item.level_name|| $t("暂无") }}</span>
      <span>{{ item.mecount||0 }}</span> <!-- 使用格式化日期过滤器 -->

      <!-- 展开/收起按钮 -->
<!--      <span v-if="item.udata" class="toggle-icon">-->
<!--        {{ expanded ? '-' : '+' }}-->
<!--      </span>-->
    </div>

    <!-- 如果展开，递归渲染子项 -->
<!--    <div v-if="expanded" class="children">-->
<!--      <TreeItem v-for="child in Object.values(item.udata)" :key="child.account" :item="child" />-->
<!--    </div>-->
  </div>
</template>

<style scoped lang="scss">
.tree-item-container {
  margin-top: 15px;
  //border-radius: 12px;
  //border-left: 1px solid #eee;
  //border-top: 1px solid #eee;
  //border-bottom: 1px solid #eee;
}

.tree-item {
  cursor: pointer;
  padding: 5px 15px;
  border: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 10px;
  //background-color: #f9f9f9;
}

.children {
  padding-left: 10px;
}

.toggle-icon {
  margin-left: 10px;
  font-weight: bold;
}

span {
  font-size: 12px;
  color: #948a8a;
  width: 14%;
}
</style>
