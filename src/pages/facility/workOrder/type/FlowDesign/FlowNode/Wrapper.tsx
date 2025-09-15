/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:35:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-22 09:55:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useMemo, useState } from 'react'
import cx from 'classnames'
import FlowAddNode from './Add'
import { ConfigMap } from '../Config/const'
// import { useModel } from 'umi'
import Config from '../Config/Normal'
import { useFlowDesignStore } from '@store/flowDesign'

interface IP {
  node: FlowDesignNodeData
  children?: React.ReactNode
}

const FlowNodeWrapper: React.FC<IP> = ({ children, node }) => {
  const { dispatchUpdateNodeConfig } = useFlowDesignStore()

  const configItems = useMemo(() => {
    if (!node.configId) {
      return null
    }
    return ConfigMap[node.configId]
  }, [node.configId])

  const [showConfig, setShowConfig] = useState(false)

  const onOk = (value: any) => {
    console.log(value)
    dispatchUpdateNodeConfig(node, value)
    setShowConfig(false)
  }

  return (
    <div className="flow-row">
      <div className="flow-box">
        <div
          className={cx('flow-item', { 'flow-item-active': false })}
          onClick={() => setShowConfig(true)}
        >
          {children}
        </div>
        <FlowAddNode node={node} />
        {!!configItems && (
          <Config
            visible={showConfig}
            onClose={() => setShowConfig(false)}
            onOk={onOk}
            node={node}
            configItems={configItems}
          />
        )}
      </div>
    </div>
  )
}
export default FlowNodeWrapper
