/*
 * @Author: linqibin
 * @Date: 2022-01-05 10:48:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 09:12:01
 * @Description: 开放平台-产品管理-详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import Main from '@/layouts/withCard'
import { Tabs } from 'antd'
import Info from './info'
import FunctionDefine from './define'
import DeviceRegister from './register'
import DeviceDevelop from './develop'
import Context from './context'
import { useApi } from '@/hooks'
import DeviceDebug from '../deviceManage/debug'
import { useParams } from 'react-router-dom'
import { Loading } from '@components'
// import type { IRouteComponentProps } from 'umi'

const ProductEdit: React.FC = (props) => {
  const params = useParams<{ id: string }>()

  const { useProductManageApi } = useApi('ProductManage')
  const { fetchProductDetail, productDetail, detailLoading } = useProductManageApi()

  return (
    <Context.Provider
      value={{ productDetail, fetchProductDetail, productId: Number(params.id) }}
    >
      <Main card={<Info />}>
        <Tabs className="custom-tabs">
          <Tabs.TabPane tab="功能定义" key={1}>
            <FunctionDefine />
          </Tabs.TabPane>
          <Tabs.TabPane tab="注册设备" key={2}>
            <DeviceRegister />
          </Tabs.TabPane>
          <Tabs.TabPane tab="设备开发" key={3}>
            <DeviceDevelop />
          </Tabs.TabPane>
          <Tabs.TabPane tab="在线调试" key={4}>
            <DeviceDebug showBack={false} {...props} />
          </Tabs.TabPane>
        </Tabs>
        <Loading show={detailLoading}/>
      </Main>
    </Context.Provider>
  )
}
export default ProductEdit
