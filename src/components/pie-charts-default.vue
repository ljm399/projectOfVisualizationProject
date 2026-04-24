<template>
  <div ref="divRef" :style="{width: width, height: height}"></div>
</template>

<script setup>
  import * as echarts from 'echarts'
  import { ref,onMounted } from 'vue'
  const props =defineProps({
    width: {
      type: String,
      default: '100%'
    },
    height: {
      type: String,
      default: '100%'
    },
    data: {
      type: Array,
      default: () => []
    }
  })
  
  let divRef = ref(null)
  onMounted(() => {
    let myChart = echarts.init(divRef.value,'dark',{renderer:'svg'});

    // 指定图表的配置项和数据
    let option = getOption()
    myChart.setOption(option);
    
  })
  
  function getOption() {
      const data = props.data
      const total = data.reduce((pre,cur)=>pre+cur.value,0)
      let option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          position: [10,10] // 设置提示框的位置
        },

        title: {
          show:true,
          text: '充电桩总数',
          left: '20%',
          top: '45%',
          textStyle: {
            color: 'white',
            fontSize: 20
          },
          subtext: '{totalStyle|' + total + '}',
          subtextStyle: {
            rich: {
              totalStyle: {
                fontSize: 20,
                color: 'white',
                //设padding使其位置居中
                padding: [0,0,0,20]
              }
            }
          }
        },

        legend: {
          orient: 'vertical', // 垂直vertical,水平horizontal
          top: 'center',
          right: '8%',
          itemGap: 20,

          //设置图例的宽度
          itemWidth: 30,
          itemHeight: 20,
          icon: 'rect',

          formatter: function (name) {
            var item = data.find(item => item.name === name)
            return (
              '{nameStyle|' + name + '}\n' +
              '{valueStyle|' + item.value + '}' +
              '{percentStyle|' + item.占比 + '}'
            )
          },

          textStyle: {
            color: 'white',
            fontSize: 20,
            padding:[0,0,0,20],
            rich: {
              nameStyle: {
                color: 'white',
                fontSize: 20,
                padding: [0,0,10,0]
              },
              valueStyle: {
                color: 'blue',
                fontSize: 18,
                padding: [0,10,0,0]
              },
              percentStyle: {
                color: 'blue',
                fontSize: 16
              }
            }
          },

        },
        series: [
          {
            name: '城市占比',
            type: 'pie',
            roseType: 'area',
            center: ['30%', '50%'],
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: false,
              position: 'center'
            },
            labelLine: {
              show: false
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 20,
                position:['50%','50%'],
                fontWeight: 'bold'
              }
            },
            data
          }
        ]
      };
      return option
  }
</script>

<style scoped>

</style>