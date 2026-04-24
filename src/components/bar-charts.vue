<template>
  <div class="bar-charts" ref="divRef" :style="{width: width, height: height}"></div>
</template>

<script setup>
  import useEcharts from '@/hooks/useEcharts.js'
  import { ref, onMounted, watch } from 'vue'
  const props = defineProps({
    width: {
      type: String,
      default: '90%'
    },
    height: {
      type: String,
      default: '90%'
    },
    datas: {
      type: Array,
      default: () => []
    }
  })  

  watch(()=>props.datas,(newVal,oldVal)=>{
    setEcharts(newVal)
  })

  let divRef = ref(null)
  let myChart = null
  onMounted(() => {
    setEcharts(props.datas)
  })
  function setEcharts(datas = []) {
    if(!myChart){
      myChart = useEcharts(divRef.value)
    }
    let option = getOption(datas)
    myChart.setOption(option)
  }

  function getOption(datas = []) {
      let chargingData = datas.map(item=>item.name)
      let chargingValue = datas.map(item=>item.value)
      let option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        grid: {
          show: false,
          left: '3%',
          right: '4%',
          bottom: '3%',
          width: '80%',
          containLabel: true
        },
        xAxis: [
          {
            name:'月份',
            type: 'category',
            data: chargingData,
            axisTick: {
              alignWithLabel: true
            },
            axisLabel: {
              color: 'blue'
            }
          }
        ],
        yAxis: [
          {
            name:'落水量',
            type: 'value',
            axisLine: {
              show: true,
              lineStyle: {
                color: 'blue'
              }
            },
            axisLabel: {
              color: 'blue'
            }
          }
        ],
       
        series: [
          {
            name: '水量',
            type: 'bar',
            barWidth: '60%',
            data: chargingValue,
            barWidth: 30,
            itemStyle: {
              color:{
                type: 'linear',
                x: 1,
                y: 1,
                x2:1,
                y2:0,
                colorStops: [
                  {
                    offset: 0,
                    color: 'rgba(0,0,255,1)'
                  },
                  {
                    offset: 1,
                    color: 'rgba(0,255,255,0.5)'
                  }
                ]
              }

            }
          }
        ]
      };
      return option
  }

  
</script>

<style scoped>
  .bar-charts {
    position: absolute;
    left: 36px;
    top: 13px;
    width: 100%;
    height: 100%;
  }
</style>