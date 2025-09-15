/*
 * @Author: linqibin
 * @Date: 2023-09-20 11:22:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-02 16:20:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getAppDownloadUrlApi } from '@/api/webview'
import styles from './index.vw.module.less'
import { linkDownload } from '@/utils/file'
import { AndroidFilled } from '@ant-design/icons'
import Logo from '@/assets/img/webview/logo.svg'

const DownloadApp: React.FC = () => {
  const onDownload = (appType: string) => {
    getAppDownloadUrlApi({ appType }).then((res) => {
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        linkDownload(data.url, 'UNI.apk')
      }
    })
  }

  return (
    <div className={styles.content}>
      <div className={styles.info}>
        {/* <h3 className={styles.title}>天枢</h3>
        <div className={styles.desc}>赋能空间 智驱未来</div> */}
        <img className={styles.logo} src={Logo} alt="" />
      </div>
      <div className={styles.tabs}>
        <div className={styles.item} onClick={() => onDownload('android')}>
          <AndroidFilled />
          Android下载
        </div>
        {/* <div className={styles.item} onClick={() => onDownload('ios')}>
          <AppleFilled />
          iOS下载
        </div> */}
      </div>
    </div>
  )
}
export default DownloadApp
