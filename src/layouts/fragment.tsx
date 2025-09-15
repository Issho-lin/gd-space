/*
 * @Author: linqibin
 * @Date: 2023-05-08 09:44:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-08 09:45:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useOutlet } from 'react-router-dom'

const FragmentLayout: React.FC = () => {
  const outlet = useOutlet()
  return <>{outlet}</>
}
export default FragmentLayout
