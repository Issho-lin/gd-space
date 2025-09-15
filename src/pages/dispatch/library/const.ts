import { ActId_Prefix } from '@/pages/facility/workOrder/type/FlowDesign/Config/const'
import { generateMapToOptions, getUUID } from '@/utils/tool'

// export function drawLinkedList(list, cols = 3) {
//   const canvas = document.createElement('canvas')
//   const ctx = canvas.getContext('2d')
//   const nodeHeight = 34
//   const verticalGap = 30
//   const horizontalGap = 30
//   const startX = 50
//   const startY = 20
//   const minWidth = 75
//   const maxWidth = 120
//   const maxTextWidth = maxWidth - 10 // 留出边距
//   const nodeBgColor = '#E0ECFC'
//   const nodeTextColor = '#171717'
//   const lineColor = '#80AAF0'

//   // 计算行数
//   const rows = Math.ceil(list.length / cols)

//   // 计算画布的总宽度和高度
//   const canvasWidth = startX + cols * (maxWidth + horizontalGap) - horizontalGap + startX
//   const canvasHeight = startY + rows * (nodeHeight + verticalGap) - verticalGap + startY

//   // 设置画布宽度和高度
//   canvas.width = canvasWidth
//   canvas.height = canvasHeight

//   canvas.style.backgroundColor = 'transparent'

//   if (!ctx) return canvas

//   // 设置线条宽度、线条末端样式和拐角样式
//   ctx.lineWidth = 1
//   ctx.lineCap = 'round' // 线段末端为圆形
//   ctx.lineJoin = 'round' // 拐角为圆形

//   for (let i = 0; i < list.length; i++) {
//     const row = Math.floor(i / cols)
//     const col = i % cols
//     const x = startX + col * (maxWidth + horizontalGap)
//     const y = startY + row * (nodeHeight + verticalGap)

//     // 计算节点宽度
//     const textWidth = Math.min(ctx.measureText(list[i]).width, maxTextWidth)
//     const nodeWidth = Math.max(minWidth, textWidth + 20) // 留出左右边距

//     ctx.setLineDash([])

//     ctx.fillStyle = nodeBgColor
//     // 绘制节点
//     ctx.fillRect(x - 0.5, y - 0.5, nodeWidth, nodeHeight)

//     // 绘制节点中的值
//     ctx.font = '12px Arial'
//     ctx.textAlign = 'center'
//     ctx.textBaseline = 'middle'

//     // 绘制文本内容，处理省略号
//     const displayedText =
//       ctx.measureText(list[i]).width > maxTextWidth ? list[i].slice(0, 8) + '...' : list[i]
//     ctx.fillStyle = nodeTextColor
//     ctx.fillText(displayedText, x + nodeWidth / 2, y + nodeHeight / 2)

//     // 绘制箭头连接线，避免最后一个节点
//     if (col < cols - 1 && i < list.length - 1) {
//       const nextX = startX + (col + 1) * (maxWidth + horizontalGap)
//       const arrowStartX = x + nodeWidth
//       const arrowY = y + nodeHeight / 2

//       ctx.strokeStyle = lineColor
//       ctx.setLineDash([5, 5]) // 设置虚线
//       ctx.lineDashOffset = 0 // 重置虚线起始位置
//       ctx.beginPath()
//       ctx.moveTo(arrowStartX, arrowY - 0.5)
//       ctx.lineTo(nextX, arrowY - 0.5)
//       ctx.stroke()
//     }

//     // 最后一列的节点，连接到下一行的首节点
//     if (col === cols - 1 && row < rows - 1 && i < list.length - 1) {
//       const nextRowY = y + nodeHeight + verticalGap
//       const nextStartX = startX
//       const arrowStartX = x + nodeWidth
//       const arrowY = y + nodeHeight / 2

//       ctx.strokeStyle = lineColor
//       ctx.setLineDash([5, 5]) // 设置虚线
//       ctx.lineDashOffset = 0 // 重置虚线起始位置
//       ctx.beginPath()
//       // 向右
//       ctx.moveTo(arrowStartX, arrowY - 0.5)
//       ctx.lineTo(arrowStartX + horizontalGap / 2 + 8.5, arrowY - 0.5)

//       // 向下
//       ctx.lineTo(arrowStartX + horizontalGap / 2 + 8.5, nextRowY - verticalGap / 2)

//       // 向左
//       ctx.lineTo(nextStartX - horizontalGap / 2 - 7.5, nextRowY - verticalGap / 2)

//       // 向下
//       ctx.lineTo(nextStartX - horizontalGap / 2 - 7.5, nextRowY + nodeHeight / 2 - 0.5)

//       // 向右
//       ctx.lineTo(nextStartX, nextRowY + nodeHeight / 2 - 0.5)
//       ctx.stroke()
//     }
//   }

//   return canvas
// }

export function drawFlowchart(list, cols = 3) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const nodeHeight = 34
  const verticalGap = 30
  const horizontalGap = 30
  const beginX = 50
  const beginY = 20
  const minWidth = 75
  const maxWidth = 120
  const maxTextWidth = maxWidth - 20 // 留出边距
  const nodeBgColor = '#E0ECFC'
  const nodeTextColor = '#171717'
  const lineColor = '#80AAF0'

  // 计算行数
  const rows = Math.ceil(list.length / cols)

  canvas.style.backgroundColor = 'transparent'

  if (!ctx) return canvas

  // 记录每行的节点位置
  const nodePositions: {
    x: number
    y: number
    width: number
    height: number
    textWidth: number
  }[][] = Array.from({ length: rows }, () => [])

  // 绘制节点和文本内容
  for (let i = 0; i < list.length; i++) {
    const row = Math.floor(i / cols)
    const col = i % cols
    const reversedCol = cols - 1 - col
    const x = beginX + (row % 2 === 0 ? col : reversedCol) * (maxWidth + horizontalGap)
    const y = beginY + row * (nodeHeight + verticalGap)

    // 计算节点宽度
    const textWidth = Math.min(ctx.measureText(list[i]).width, maxTextWidth)
    const nodeWidth = Math.max(minWidth, textWidth + 10) // 留出左右边距

    // console.log(textWidth, nodeWidth, maxTextWidth)

    // 记录当前节点位置
    nodePositions[row].push({
      x,
      y,
      width: nodeWidth,
      height: nodeHeight,
      textWidth,
    })
  }

  // 计算画布的总宽度和高度
  // const canvasWidth = beginX + cols * (maxWidth + horizontalGap) - horizontalGap + 30
  const canvasWidth =
    Math.max(...nodePositions.map((row) => Math.max(...row.map((r) => r.width + r.x)))) + beginX
  const canvasHeight = beginY + rows * (nodeHeight + verticalGap) - verticalGap + beginY

  // 设置画布宽度和高度
  canvas.width = canvasWidth
  canvas.height = canvasHeight

  // 绘制每一行相邻节点之间的连接线
  for (let row = 0; row < nodePositions.length; row++) {
    const rowNodes = nodePositions[row]
    for (let col = 0; col < rowNodes.length; col++) {
      const currentNode = rowNodes[col]

      const { x, y, width: nodeWidth } = currentNode

      ctx.setLineDash([])

      ctx.fillStyle = nodeBgColor
      // 绘制节点
      ctx.fillRect(x - 0.5, y - 0.5, nodeWidth, nodeHeight)

      // 绘制节点中的值
      ctx.font = '12px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const i = row * cols + col

      // 绘制文本内容，处理省略号
      // const displayedText = textWidth > maxTextWidth ? list[i].slice(0, 6) + '...' : list[i]
      ctx.fillStyle = nodeTextColor
      ctx.fillText(list[i], x + nodeWidth / 2, y + nodeHeight / 2, nodeWidth - 20)

      if (col === rowNodes.length - 1) {
        continue
      }

      const nextNode = rowNodes[col + 1]

      // 计算连接线起点和终点
      const startX = row % 2 === 0 ? currentNode.x + currentNode.width : currentNode.x
      const startY = currentNode.y + currentNode.height / 2
      const endX = row % 2 === 0 ? nextNode.x : nextNode.x + nextNode.width
      const endY = nextNode.y + nextNode.height / 2

      // console.log(`(${startX}, ${startY})`, `(${endX}, ${endY})`)

      ctx.strokeStyle = lineColor
      ctx.setLineDash([5, 5]) // 设置虚线
      ctx.lineDashOffset = 0 // 重置虚线起始位置
      // 绘制连接线
      ctx.beginPath()
      ctx.moveTo(startX, startY)
      ctx.lineTo(endX, endY)
      //   ctx.strokeStyle = '#000000'; // 连接线颜色
      ctx.stroke()

      // 计算箭头的中点
      const arrowX = (startX + endX) / 2
      const arrowY = (startY + endY) / 2

      // 计算箭头的角度
      const angle = Math.atan2(endY - startY, endX - startX)

      // 箭头的三个点
      const arrowLength = 8
      const arrowPoint1X = arrowX - arrowLength * Math.cos(angle - Math.PI / 6)
      const arrowPoint1Y = arrowY - arrowLength * Math.sin(angle - Math.PI / 6)
      const arrowPoint2X = arrowX - arrowLength * Math.cos(angle + Math.PI / 6)
      const arrowPoint2Y = arrowY - arrowLength * Math.sin(angle + Math.PI / 6)

      // 绘制箭头
      ctx.fillStyle = lineColor
      ctx.beginPath()
      ctx.moveTo(arrowX, arrowY)
      ctx.lineTo(arrowPoint1X, arrowPoint1Y)
      ctx.lineTo(arrowPoint2X, arrowPoint2Y)
      ctx.closePath()
      ctx.fill()

      //  最后一个节点
      if (col === rowNodes.length - 2 && row < nodePositions.length - 1) {
        const lastStartX = row % 2 === 0 ? nextNode.x + nextNode.width : nextNode.x
        const midX = row % 2 === 0 ? lastStartX + horizontalGap : lastStartX - horizontalGap
        const nextRowNode = nodePositions[row + 1][0]
        const nextEndX = row % 2 === 0 ? nextRowNode.x + nextRowNode.width : nextRowNode.x
        ctx.strokeStyle = lineColor
        ctx.setLineDash([5, 5]) // 设置虚线
        ctx.lineDashOffset = 0 // 重置虚线起始位置
        // 绘制连接线
        ctx.beginPath()
        // 向右/向左
        ctx.moveTo(lastStartX, startY)
        ctx.lineTo(midX, endY)
        // 向下
        ctx.lineTo(midX, endY + nodeHeight + verticalGap)
        // 向左/向右
        ctx.lineTo(nextEndX, endY + nodeHeight + verticalGap)
        //   ctx.strokeStyle = '#000000'; // 连接线颜色
        ctx.stroke()

        // 绘制向下连接线的箭头
        const downArrowX = midX
        const downArrowY = (startY + nextRowNode.y + nextRowNode.height / 2) / 2
        const downArrowLength = 8

        ctx.fillStyle = lineColor
        ctx.beginPath()
        ctx.moveTo(downArrowX, downArrowY)
        ctx.lineTo(
          downArrowX - downArrowLength / Math.tan(Math.PI / 3),
          downArrowY - downArrowLength + 2,
        )
        ctx.lineTo(
          downArrowX + downArrowLength / Math.tan(Math.PI / 3),
          downArrowY - downArrowLength + 2,
        )
        ctx.closePath()
        ctx.fill()
      }
    }
  }

  return canvas
}

export const LIB_TYPE_MAP = new Map([
  [1, '火灾事故'],
  [2, '自然灾害'],
  [3, '公共卫生事件'],
  [4, '社会安全事件'],
])
export const LIB_TYPE_OPTIONS = generateMapToOptions(LIB_TYPE_MAP)

export const typeCode = 'EMERGENCY_PLAN'

export type NORMAL_DATA = {
  flowId?: number
  flowName: string
  flowCode: string
  typeCode: string
  parentCode?: string
  openStatus: number
}

const createNode = (type: string, pid?: string) => {
  const id = getUUID(23)
  return {
    id: ActId_Prefix + id,
    pid,
    name: '自定义节点',
    type,
    addable: { normal: () => createNode('1', ActId_Prefix + id) },
    deletable: true,
    childNode: null,
    configId: '10',
    actConfig: {
      orderType: typeCode,
      businessCode: ActId_Prefix + id,
      businessName: '自定义节点',
      openStatus: 0,
    },
    sequenceFlow: `Flow_${id}`,
  }
}

enum DEFAULT_NODE_CODE {
  START = 'START',
  SITE_HANDING = 'SITE_HANDING',
  CALL_119 = 'CALL_119',
  REPORTED_HIGHER = 'REPORTED_HIGHER',
  COOPERATE_ESCAPE = 'COOPERATE_ESCAPE',
  END = 'END',
}

const REQUIRED_NODE_CODE_SET = new Set([
  DEFAULT_NODE_CODE.START,
  DEFAULT_NODE_CODE.SITE_HANDING,
  DEFAULT_NODE_CODE.END,
])
const DEFAULT_NODE_CODE_SET = new Set([
  ...REQUIRED_NODE_CODE_SET,
  DEFAULT_NODE_CODE.CALL_119,
  DEFAULT_NODE_CODE.REPORTED_HIGHER,
  DEFAULT_NODE_CODE.COOPERATE_ESCAPE,
])

class ListNode {
  id: string
  pid?: string
  name: string
  type: string
  addable: any
  deletable: boolean
  configId: string
  actConfig: {
    orderType: string
    businessCode: string
    businessName: string
    openStatus: number
    actId?: string
    actName: string
  }
  childNode: any
  constructor(value: NORMAL_DATA, next = null) {
    this.id = value.flowCode
    this.pid = value.parentCode
    this.name = value.flowName
    this.type = '1'
    this.addable =
      value.flowCode === DEFAULT_NODE_CODE.END ? false : { normal: () => createNode('1', this.id) }
    this.deletable = !DEFAULT_NODE_CODE_SET.has(this.id as any)
    this.configId = REQUIRED_NODE_CODE_SET.has(this.id as any) ? '9' : '10'
    this.actConfig = {
      actId: value.flowId ? value.flowCode : undefined,
      actName: value.flowName,
      orderType: value.typeCode,
      businessCode: value.flowCode,
      businessName: value.flowName,
      openStatus: value.openStatus,
    }
    this.childNode = next
  }
}

export function arrayToNodeData(arr: NORMAL_DATA[]) {
  if (arr.length === 0) {
    return null
  }

  // Create the head node with the first element of the array
  const head = new ListNode(arr[0])
  let current = head

  // Iterate through the array and create the subsequent nodes
  for (let i = 1; i < arr.length; i++) {
    current.childNode = new ListNode(arr[i])
    current = current.childNode
  }

  return head
}

export const defaultNodeList = [
  { flowName: '启动预案', flowCode: DEFAULT_NODE_CODE.START, typeCode, openStatus: 1 },
  { flowName: '派人现场处理', flowCode: DEFAULT_NODE_CODE.SITE_HANDING, typeCode, openStatus: 1 },
  { flowName: '拨打119', flowCode: DEFAULT_NODE_CODE.CALL_119, typeCode, openStatus: 0 },
  { flowName: '向上级汇报', flowCode: DEFAULT_NODE_CODE.REPORTED_HIGHER, typeCode, openStatus: 0 },
  { flowName: '配合逃生', flowCode: DEFAULT_NODE_CODE.COOPERATE_ESCAPE, typeCode, openStatus: 0 },
  { flowName: '处置完毕', flowCode: DEFAULT_NODE_CODE.END, typeCode, openStatus: 1 },
]
