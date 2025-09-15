/*
 * @Author: linqibin
 * @Date: 2022-01-14 15:58:51
 * @LastEditors: liuyue
 * @LastEditTime: 2022-03-18 15:27:37
 * @Description: 访客管理（废弃）
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Title, Form, Query, ButtonSeries, Button } from '@/components'

const AccessVisitor: React.FC = () => {
  return (
    <>
      <Title>
        <Form width="auto" layoutMode="inline">
          <Form.Item>
            <Query placeholder="搜索人员姓名" />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search">
            查询
          </Button>
          <Button type="primary">访客登记</Button>
        </ButtonSeries>
      </Title>
    </>
  )
}
export default AccessVisitor
