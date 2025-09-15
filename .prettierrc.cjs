/*
 * @Author: linqibin
 * @Date: 2023-05-05 09:07:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-05 10:07:27
 * @Description: 
 * 
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const fabric = require('@umijs/fabric')

module.exports = {
  ...fabric.prettier,
  semi: false,
  eslintIntegration: true,
}