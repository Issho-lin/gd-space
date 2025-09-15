/*
 * @Author: linqibin
 * @Date: 2023-07-06 08:41:59
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-06 14:41:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
// import FlowAddNode from './Add'

interface IP {
  node: FlowDesignNodeData
}

const FlowStartNode: React.FC<IP> = () => {
  return (
    <div className="flow-row">
      <div className="flow-box">
        <div className="flow-item">
          <div className="node-name node-start">开始</div>
        </div>
        {/* <FlowAddNode node={node} /> */}
        <div className="after-node-btn" />
      </div>
    </div>
  )
}
export default FlowStartNode
