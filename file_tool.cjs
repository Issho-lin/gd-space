/*
 * @Author: linqibin
 * @Date: 2024-01-19 17:22:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 09:39:01
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const path = require('path')
const fs = require('fs')

function readDir(entry) {
    const dirInfo = fs.readdirSync(entry)
    dirInfo.forEach(item => {
        const location = path.join(entry, item)
        const info = fs.statSync(location)
        if (info.isDirectory()) {
            readDir(location)
        } else {
            if (location.endsWith('.less') && !location.endsWith('.module.less')) {
                const newLocation = location.replace('.less', '.module.less')
                fs.renameSync(location, newLocation)
                console.log(`file:${newLocation}`)
            }
        }
    })
}

readDir(path.join(__dirname, '/src/pages/setting/platform/electronicMap'))