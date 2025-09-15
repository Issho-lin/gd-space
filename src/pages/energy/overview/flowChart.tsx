/*
 * @Author: linqibin
 * @Date: 2024-06-03 18:33:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-23 09:24:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Sankey } from '@/components/charts'
import { useMemo } from 'react'
import type { LinkType, NodeType } from '@/hooks/useApi/energy/overview'
import { useStyleStore } from '@store/style'
// import type { EChartsType } from 'echarts'

interface IProps {
  data: {
    nodes: NodeType[]
    links: LinkType[]
  }
}

const FlowChart: React.FC<IProps> = ({ data }) => {
  const theme = useStyleStore((state) => state.theme)

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        triggerOn: 'mousemove',
      },
      series: {
        type: 'sankey',
        layout: 'none',
        top: 50,
        left: 50,
        right: 100,
        nodeGap: 14,
        layoutIterations: 0,
        data: data.nodes,
        links: data.links,
        draggable: false,
        focusNodeAdjacency: 'allEdges',
        tooltip: {
          formatter: function (params) {
            if (params.dataType === 'edge') {
              return `${params.data.source}：${params.data.sourceValue} ${
                params.data.unit ?? ''
              } --- ${params.data.target}：${params.data.targetValue} ${params.data.unit ?? ''}`
            } else {
              return `${params.name}：${params.value} ${params.data.unit ?? ''}`
            }
          },
        },
        levels: [
          {
            depth: 0,
            lineStyle: {
              color: 'source',
              opacity: 0.2,
            },
          },
          {
            depth: 1,
            lineStyle: {
              color: 'source',
              opacity: 0.2,
            },
          },
          {
            depth: 2,
            lineStyle: {
              color: 'source',
              opacity: 0.2,
            },
          },
          {
            depth: 3,
            label: {
              fontSize: 12,
            },
          },
        ],
        label: {
          textBorderColor: '#ffffff',
          textBorderWidth: theme === 'dark' ? 0 : 2,
        },
        itemStyle: {
          normal: {
            borderWidth: 0,
          },
        },
      },
    }
  }, [data.links, data.nodes, theme])

  return (
    <Sankey
      // getInstance={(e) => (chart.current = e)}
      option={option}
      height="360px"
      width="100%"
    />
  )
}
export default FlowChart
