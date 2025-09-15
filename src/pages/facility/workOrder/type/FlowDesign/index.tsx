/*
 * @Author: linqibin
 * @Date: 2023-07-06 09:40:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 14:52:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import FlowStartNode from './FlowNode/Start'
import FlowNode from './FlowNode'
import FlowEndNode from './FlowNode/End'
import './index.less'
import { useFlowDesignStore } from '@store/flowDesign'

const FlowDesign: React.FC = () => {
  const { nodeData } = useFlowDesignStore()
  return (
    <div className="designer-wrap">
      <div className="designer-content-box">
        <div className="flow-design-wrap">
          <div id="flow-design" className="flow-design-container">
            <div id="flow-design-content" className="flow-design-content">
              <FlowStartNode node={nodeData} />
              <FlowNode node={nodeData} />
              <FlowEndNode />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default FlowDesign
