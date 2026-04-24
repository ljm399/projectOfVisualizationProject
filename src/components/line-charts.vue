<template>
  <div ref="divRef" :style="{width: width, height: height}"></div>
</template>

<script setup>
  import useEcharts from '@/hooks/useEcharts.js'
  import { ref, onMounted, watch } from 'vue'
  const props = defineProps({
    width: {
      type: String,
      default: '100%'
    },
    height: {
      type: String,
      default: '100%'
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
      let option = {
        tooltip: {
          trigger: 'axis', // 除axis外还有item
          axisPointer: {
            type: 'cross'
          }
        },
        legend: {
          show:true,
          left: 'center',
          top: 'bottom',
          icon: 'rect',
          textStyle: {
            color: 'blue',
            fontSize: 20
          },
          data: ['正常','异常']
        },
        grid: {
          top: 70,
          bottom: 50
        },
        xAxis: [
          {
            type: 'category',
            axisLine: {
              show: true,
              onZero: false,
              lineStyle : {
                color: 'blue'
              }
            },
            axisLabel: {
              color: 'blue'
            },
            // prettier-ignore
            data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
          }
        ],
        yAxis: [
          {
            type: 'value',
            axisLabel: {
              color: 'blue'
            },
            splitLine: {
              show: false
            },
          }
        ],
        series: [
          {
            name: '正常',
            type: 'line',
            smooth: true,
            showSymbol: false,
            emphasis: {
              focus: 'series'
            },
            data: datas[0].data,
            areaStyle: {
              color: {
                  type: 'linear',
                  x:0,
                  y:0,
                  x2:0,
                  y2:1,
                  colorStops: [
                    {
                      offset: 0,
                      color: 'rgba(124, 252, 0, 1)'
                    },
                    {
                      offset: 1,
                      color: 'rgba(124, 252, 0, 0)'
                    }
                  ]
                }
            }
          },
          {
            name: '异常',
            type: 'line',
            showSymbol: false,
            smooth: true,
            emphasis: {
              focus: 'series'
            },
            data: datas[1].data,
            areaStyle: {
              color: {
                  type: 'linear',
                  x:0,
                  y:0,
                  x2:0,
                  y2:1,
                  colorStops: [
                    {
                      offset: 0,
                      color: 'rgba(139, 0, 0, 1)'
                    },
                    {
                      offset: 1,
                      color: 'rgba(139, 0, 0, 0)'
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

</style>