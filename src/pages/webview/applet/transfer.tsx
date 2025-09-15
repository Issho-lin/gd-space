/*
 * @Author: linqibin
 * @Date: 2024-10-29 09:53:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-29 10:07:29
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useLocation } from '@hooks'

const AppletWebviewTransfer: React.FC = () => {
  const { query } = useLocation<{ url: string }>()

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <iframe src={query.url} width="100%" height="100%" frameBorder={0} />
    </div>
  )
}
export default AppletWebviewTransfer
