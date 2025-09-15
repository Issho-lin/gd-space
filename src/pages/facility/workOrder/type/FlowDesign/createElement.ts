import xmlFormat from 'xml-formatter'

interface Config {
  id: string
  name: string
  startId: string
  endId: string
}

export function getLastNode(nodeData: FlowDesignNodeData): FlowDesignNodeData {
  if (!nodeData.childNode) {
    return nodeData
  }
  return getLastNode(nodeData.childNode)
}

export function createUserTask(
  nodeData: FlowDesignNodeData,
  xmlDoc: XMLDocument,
  process: Element,
  config: Config,
) {
  if (!nodeData) {
    return
  }
  const userTask = xmlDoc.createElement('bpmn2:userTask')
  userTask.setAttribute('id', nodeData.id)
  userTask.setAttribute('name', nodeData.name)
  if (nodeData.actConfig?.actName) {
    userTask.setAttribute('name', nodeData.actConfig.actName)
  }
  if (nodeData.sequenceFlow) {
    const incoming = xmlDoc.createElement('bpmn2:incoming')
    incoming.innerHTML = nodeData.sequenceFlow
    userTask.appendChild(incoming)
  }
  if (nodeData.childNode?.sequenceFlow) {
    const outgoing = xmlDoc.createElement('bpmn2:outgoing')
    outgoing.innerHTML = nodeData.childNode.sequenceFlow
    userTask.appendChild(outgoing)
  } else {
    // 最后一个节点，连接结束节点
    const outgoing = xmlDoc.createElement('bpmn2:outgoing')
    // const sequenceFlowId = config.endId.replace('Event', 'Flow')
    const sequenceFlowId = 'Flow_0fgpn0t'
    outgoing.innerHTML = sequenceFlowId
    userTask.appendChild(outgoing)
  }
  if (nodeData.pid) {
    userTask.setAttribute('activiti:assignee', '${assignee}')
    const multiInstanceLoopCharacteristics = xmlDoc.createElement(
      'bpmn2:multiInstanceLoopCharacteristics',
    )
    multiInstanceLoopCharacteristics.setAttribute('activiti:collection', 'assigneeList')
    multiInstanceLoopCharacteristics.setAttribute('activiti:elementVariable', 'assignee')
    const completionCondition = xmlDoc.createElement('bpmn2:completionCondition')
    completionCondition.setAttribute('xsi:type', 'bpmn2:tFormalExpression')
    if (nodeData.actConfig?.multiMode < 2) {
      // 单实例/或审
      completionCondition.innerHTML = '${nrOfCompletedInstances/nrOfInstances&gt;0}'
    } else if (nodeData.actConfig?.multiMode === 2) {
      // 会审
      completionCondition.innerHTML = '${nrOfCompletedInstances/nrOfInstances==1}'
    }
    multiInstanceLoopCharacteristics.appendChild(completionCondition)
    userTask.appendChild(multiInstanceLoopCharacteristics)
  }
  process.appendChild(userTask)

  if (nodeData.sequenceFlow) {
    const sequenceFlow = xmlDoc.createElement('bpmn2:sequenceFlow')
    sequenceFlow.setAttribute('id', nodeData.sequenceFlow)
    if (nodeData.pid) {
      sequenceFlow.setAttribute('sourceRef', nodeData.pid)
    } else {
      sequenceFlow.setAttribute('sourceRef', config.startId)
    }
    sequenceFlow.setAttribute('targetRef', nodeData.id)
    process.appendChild(sequenceFlow)
  }
  if (nodeData.childNode) {
    createUserTask(nodeData.childNode, xmlDoc, process, config)
  }
}

export function createElement(nodeData: FlowDesignNodeData, config: Config) {
  const xmlDoc = document.implementation.createDocument('', '', null)

  const process = xmlDoc.createElement('bpmn2:process')
  process.setAttribute('id', config.id)
  process.setAttribute('name', config.name)
  process.setAttribute('isExecutable', 'true')

  const startEvent = xmlDoc.createElement('bpmn2:startEvent')
  startEvent.setAttribute('id', config.startId)

  if (nodeData.sequenceFlow) {
    const startOutgoing = xmlDoc.createElement('bpmn2:outgoing')
    startOutgoing.innerHTML = nodeData.sequenceFlow
    startEvent.appendChild(startOutgoing)
  }

  process.appendChild(startEvent)

  createUserTask(nodeData, xmlDoc, process, config)

  const lastNode = getLastNode(nodeData)

  // console.log(lastNode)

  const endEvent = xmlDoc.createElement('bpmn2:endEvent')
  endEvent.setAttribute('id', config.endId)

  if (lastNode) {
    const endIncoming = xmlDoc.createElement('bpmn2:incoming')
    // const sequenceFlowId = config.endId.replace('Event', 'Flow')
    const sequenceFlowId = 'Flow_0fgpn0t'
    endIncoming.innerHTML = sequenceFlowId
    endEvent.appendChild(endIncoming)
    process.appendChild(endEvent)
    const sequenceFlow = xmlDoc.createElement('bpmn2:sequenceFlow')
    sequenceFlow.setAttribute('id', sequenceFlowId)
    sequenceFlow.setAttribute('sourceRef', lastNode.id)
    sequenceFlow.setAttribute('targetRef', config.endId)
    process.appendChild(sequenceFlow)
  }

  const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>'

  const definitions = xmlDoc.createElement('bpmn2:definitions')
  definitions.setAttribute('xmlns:xsi', 'http://www.w3.org/2001/XMLSchema-instance')
  definitions.setAttribute('xmlns:bpmn2', 'http://www.omg.org/spec/BPMN/20100524/MODEL')
  definitions.setAttribute('xmlns:bpmndi', 'http://www.omg.org/spec/BPMN/20100524/DI')
  definitions.setAttribute('xmlns:dc', 'http://www.omg.org/spec/DD/20100524/DC')
  definitions.setAttribute('xmlns:di', 'http://www.omg.org/spec/DD/20100524/DI')
  definitions.setAttribute('xmlns:activiti', 'http://activiti.org/bpmn')
  definitions.setAttribute('id', 'diagram_' + config.id)
  definitions.setAttribute('targetNamespace', 'http://activiti.org/bpmn')

  definitions.appendChild(process)

  // console.log(definitions)
  return xmlFormat(xmlHeader + new XMLSerializer().serializeToString(definitions))
}

export function createTaskNameList(nodeData: FlowDesignNodeData | null, list: string[] = []) {
  if (!nodeData) {
    return list
  }
  return createTaskNameList(nodeData.childNode, [...list, nodeData.name])
}
