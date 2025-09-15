/*
 * @Author: linqibin
 * @Date: 2023-07-06 11:10:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-29 14:25:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useFlowDesignStore } from '@store/flowDesign'
import FlowNodeWrapper from './Wrapper'
import minusIcon from '@/assets/img/flowDesign/minusIcon.png'

interface IP {
  node: FlowDesignNodeData
}

const FlowNormalNode: React.FC<IP> = ({ node }) => {
  const { dispatchDeleteNode } = useFlowDesignStore()

  const onDetele = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.stopPropagation()
    e.preventDefault()
    dispatchDeleteNode(node)
  }
  return (
    <FlowNodeWrapper node={node}>
      <div className="flow-node-box">
        <div className="node-name node-tz">
          <span className="node-name-title">{node.name}</span>
          {node.deletable && (
            <a onClick={onDetele}>
              <img src={minusIcon} alt="" />
            </a>
          )}
        </div>
        <div className="node-main">
          <span className="hint-title">
            {node.actConfig?.actId ? '已配置，点击更改' : '点击去配置'}
          </span>
        </div>
      </div>
    </FlowNodeWrapper>
  )
}
export default FlowNormalNode
