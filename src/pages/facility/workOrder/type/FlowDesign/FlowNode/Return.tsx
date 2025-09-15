/*
 * @Author: linqibin
 * @Date: 2023-07-06 15:29:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-11 14:50:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import FlowNodeWrapper from './Wrapper'

interface IP {
  node: FlowDesignNodeData
}

const FlowReturnNode: React.FC<IP> = ({ node }) => {
  return (
    <FlowNodeWrapper node={node}>
      <div className="flow-node-box">
        <div className="node-name node-transact">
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
export default FlowReturnNode
