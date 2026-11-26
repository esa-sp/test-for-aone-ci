<template>
  <LabStamp title="长 TTL（版本隔离/回滚）" rule="swr: 86400" expect="新版本首次访问是冷缓存；回滚到旧版本后返回旧版本当时的 renderId" />
</template>
