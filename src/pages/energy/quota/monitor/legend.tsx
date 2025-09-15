/*
 * @Author: linqibin
 * @Date: 2024-05-10 17:48:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-03 16:57:54
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Row, Space } from 'antd'
import React from 'react'

const Block: React.FC<{ color: string; type: string }> = ({ color, type }) => {
  return (
    <div
      style={{
        background: color,
        width: type !== 'line' ? 10 : 24,
        height: type !== 'line' ? 10 : 2,
        borderRadius: type === 'round' ? '50%' : '0',
      }}
    />
  )
}

const Legend: React.FC<{
  data: {
    color: string
    text: string
    type: string
  }[]
  style?: React.CSSProperties
  fontSize?: number
}> = ({ data, style, fontSize }) => {
  return (
    <Row justify="end" style={style}>
      <Space size="large">
        {data.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <Space key={index}>
            <Block color={item.color} type={item.type} />
            <span style={{ fontSize }}>{item.text}</span>
          </Space>
        ))}
      </Space>
    </Row>
  )
}
export default Legend
