<template>
  <div class="grid grid-cols-6 gap-8">
    <div class="col-span-2">
    <UNavigationMenu orientation="vertical" :items="items"></UNavigationMenu>
    </div>
    <div class="col-span-4">
      <NuxtPage></NuxtPage>
    </div>
  </div>
</template>

<script setup>
const items = [
  {
    label: 'Profile',
    to: '/settings/profile'
  },
    {
    label: 'Avatar',
    to: '/settings/avatar'
  },
    {
    label: 'Settings',
    to: '/settings/settings'
  }
]

</script>