<script setup>
const user = useSupabaseUser();
const supabase = useSupabaseClient();
const {url} = useAvatarUrl()

const items = ref([
  [
    {
      label: user.value.email,
      avatar: {
        src: url,
        loading: 'lazy'
      },
      type: 'label'
    }
  ],
  [
    {
      label: 'Settings',
      icon: 'i-lucide-cog',
      kbds: [','],
      onSelect() {
      return navigateTo('/settings/profile')
    }
    }
  ],
  [
    {
      label: 'Logout',
      icon: 'i-lucide-log-out',
      color: 'error',
      kbds: ['shift', 'meta', 'q'],
      onSelect: async () => {
        await supabase.auth.signOut();
        return navigateTo("/login")
      }
    }
  ]
])
</script>

<template>
  <UDropdownMenu :items="items" v-if="user">
    <UButton
      :avatar="{ src: url, loading: 'laxy' }"
      size="lg"
      color="neutral"
      variant="outline"
    ></UButton>
  </UDropdownMenu>
</template>
