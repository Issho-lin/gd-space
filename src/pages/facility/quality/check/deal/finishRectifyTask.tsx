/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 10:07:19
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { Form, UploadPicture } from '@/components'
import { Input, Space } from 'antd'
import { CheckTaskUploadUrl } from '@/api/facility/quality/check'
import { Regs } from '@/utils/check'
const FinishRectifyTask: React.FC = () => {
  return (
    <>
      <Form.Item
        label="完成描述"
        name="completeDesc"
        rules={[
          { required: true, message: '请输入完成描述' },
          { max: 1000, message: '不超过1000个字符' },
          { pattern: Regs.charCn, message: '不能有空格及特殊字符' },
        ]}
      >
        <Input.TextArea rows={4} placeholder="请输入事件描述" maxLength={1000} showCount />
      </Form.Item>
      <Form.Item label="图片">
        <Space direction="vertical">
          <span>目前支持的文件类型为jpg、png，限制上传6张，图片限制10M</span>
          <Form.Item name="uploadPath" noStyle>
            <UploadPicture
              maxCount={6}
              uploadUrl={CheckTaskUploadUrl}
              accept="image/jpeg,image/jpg,image/png"
            />
          </Form.Item>
        </Space>
      </Form.Item>
    </>
  )
}
export default FinishRectifyTask
