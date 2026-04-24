<template>
  <div class="screen-bg">
    <div class="header"></div>

    <div class="left-top">
      <pie-charts :datas="pieData"></pie-charts>
    </div>
    <div class="left-bottom">
      <line-charts :datas="lineData"></line-charts>
    </div>

    <div class="right-top">
      <right-top-svg :datas="chargingTop4"></right-top-svg>
    </div>
    <div class="right-center">
      <bar-charts :datas="chargingStattisticsData"></bar-charts>
    </div>
    <div class="right-bottom">
      <right-bottom-svg :datas="exceptionMonitoring"></right-bottom-svg>
    </div>

    <div class="mid-center">
      <MidCenter></MidCenter>
    </div>
    <div class="mid-bottom">
      <bottom-panel :datas="dataAnalysis"></bottom-panel>
    </div>
  </div>
</template>

<script setup>
  // import {homeData2} from '@/views/config/home-data.js' // js中导入
  import PieCharts from '@/components/pie-charts-improvement.vue'
  import LineCharts from '@/components/line-charts.vue'
  import BarCharts from '@/components/bar-charts.vue'
  import RightBottomSvg from '@/components/right-bottom-svg.vue'
  import MidCenter from '@/components/mid-center-svg.vue'
  import BottomPanel from '@/components/bottom-panel.vue'
  import RightTopSvg from '@/components/right-top-svg.vue'
  import homeData from '@/views/config/home-data.json'
  import {chargingStattistics} from '@/views/config/home-data.js'
  import { ref } from 'vue'
  import {getPowerScreenData} from '@/services/index'

  // 则对应数据都是响应式的
  let pieData = ref(homeData.chargingPile.data)
  let lineData = ref(homeData.processMonitoring.data)
  let chargingStattisticsData = ref(chargingStattistics)
  let exceptionMonitoring = ref(null)
  let dataAnalysis = ref(null)
  let chargingTop4 = ref(null)

  // 获取数据
  getPowerScreenData().then(res => {
    console.log('res.data',res.data)
    pieData.value = res.data.chargingPile.data
    lineData.value = res.data.processMonitoring.data
    chargingStattisticsData.value = res.data.chargingStatistics.data
    exceptionMonitoring.value = res.data.exceptionMonitoring.data
    dataAnalysis.value = res.data.dataAnalysis.data
    chargingTop4.value = res.data.chargingTop4.data
    console.log('chargingTop4.value',chargingTop4.value)
  })


</script>

<style scoped>
  .screen-bg {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    padding: 21px;
    background-image: url('@/assets/images/bg.png');
  }

  .screen-bg>.header {
    position: absolute;
    top: 21px;
    left: 0;
    right: 0;
    height: 56px;

    background-image: url('@/assets/images/bg_header.svg');
  }

  .left-top {
  /* 定位 */
    position: absolute;
    left: 16px;
    top: 116px;
    width: 536px;
    height: 443px;

    /* 背景 */
    background-image: url(@/assets/images/bg_left-top.svg);
}

  .left-bottom {
      /* 定位 */
    position: absolute;
    left: 16px;
    bottom: 70px;
    height: 443px;
    width: 536px;
    /* 背景 */
    background-image: url(../assets/images/bg_left_bottom.svg);
  }

  .right-top {
    position: absolute;
    right: 17px;
    top: 96px;
    width: 519px;
    height: 327px;

    background-image: url(../assets/images/bg_right_top.svg);
  }

  .right-center {
    position: absolute;
    right: 17px;
    top: 443px;
    width: 519px;
    height: 327px;

    background-image: url(../assets/images/bg_right_center.svg);
  }

  .right-bottom {
    position: absolute;
    right: 17px;
    bottom: 65px; 
    width: 519px;
    height: 242px;

    display: flex;
    justify-content: center;
    align-items: center;

    background-image: url(../assets/images/bg_right_bottom.svg);
  }
  .mid-center {
    position: absolute;
    right: 560px;
    bottom: 272px;
    width: 823px;
    height: 710px;

    border: 2px solid pink;
  }

  .mid-bottom {
    position: absolute;
    right: 560px;
    bottom: 49px;
    width: 823px;
    height: 209px;

    background-image: url(../assets/images/bg_bottom.svg);
  }

</style>