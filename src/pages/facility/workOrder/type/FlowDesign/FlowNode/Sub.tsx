/*
 * @Author: linqibin
 * @Date: 2023-07-06 15:24:00
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-18 08:46:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import FlowNodeWrapper from './Wrapper'

interface IP {
  node: FlowDesignNodeData
}

const SubFlowNode: React.FC<IP> = ({ node }) => {
  return (
    <FlowNodeWrapper node={node}>
      <div className="flow-node-box">
        <div className="node-name node-sp">
          <span className="node-name-title">{node.name}</span>
          {/* <img src="" alt="" /> */}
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
export default SubFlowNode
