import * as echarts from 'echarts'
import { onUnmounted } from 'vue'
export default function useEcharts(divEl) {
  let myChart = echarts.init(divEl,null,{renderer:'svg'});

  function setOption(option) {
    myChart.setOption(option)
  }

  // 监听窗口大小变化
  function resizeEcharts() {
    myChart.resize()
  }

  onUnmounted(() => {
    myChart.dispose()
  })

  return {
    myChart,
    setOption,
    resizeEcharts
  }
}
