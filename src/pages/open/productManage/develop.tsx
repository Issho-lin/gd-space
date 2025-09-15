/*
 * @Author: linqibin
 * @Date: 2022-01-05 14:38:08
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 11:26:53
 * @Description: 开放平台-产品管理-设备开发
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './develop.module.less'

const DeviceDevelop: React.FC = () => {
  return (
    <div className={styles['device-develop']}>
      <dl>
        <dt>1、设备id烧录</dt>
        <dd>将设备凭证(Device_id、Authkey)烧录到设备，可快速激活设备</dd>
        <dd>
          <a>查看开发文档</a>
        </dd>
      </dl>
      <dl>
        <dt>2、设备开发</dt>
        <dd>获取设备SDK，进行MCU开发，并烧录程序。</dd>
        <dd>
          <a>获取SDK</a>
          <a>查看开发文档</a>
        </dd>
      </dl>
    </div>
  )
}
export default DeviceDevelop
