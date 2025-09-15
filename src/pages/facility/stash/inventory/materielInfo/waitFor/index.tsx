/*
 * @Author: linqibin
 * @Date: 2023-07-31 15:03:21
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-31 15:31:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Radio } from 'antd'
import { useState } from 'react'
import Standard from './standard'
import Outside from './outside'

const WaitFor: React.FC = () => {
  const [type, setType] = useState(1)
  return (
    <>
      <Radio.Group optionType="button" value={type} onChange={(e) => setType(e.target.value)}>
        <Radio value={1}>标准物料</Radio>
        <Radio value={2}>库外物料</Radio>
      </Radio.Group>
      <div style={{ display: type === 1 ? 'block' : 'none' }}>
        <Standard />
      </div>
      <div style={{ display: type === 2 ? 'block' : 'none' }}>
        <Outside />
      </div>
    </>
  )
}
export default WaitFor
