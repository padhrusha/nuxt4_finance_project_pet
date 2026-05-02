<template>
  <div>
    <div class="font-bold" :class="[colorClass]"> {{ title }}</div>
    <div class="text-2xl font-extrabold text-black dark:text-white mb-2">
      <USkeleton class="h-8 w-full" v-if="loading"></USkeleton>
      <div v-else>{{ currency }}</div>
    </div>
    <div>
      <USkeleton class="h-6 w-full" v-if="loading"></USkeleton>
      <div v-else class="flex space-x-1 items-center text-sm">
        <UIcon :name="icon" class="w-6 h-6" :class="colorClass"></UIcon>
        <div class="text-gray-500 dark:text-gray-400">
          {{percentegeTrand}} vs last period
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
  amount: Number,
  lastAmount: Number,
  color: String,
  loading: Boolean
})

const {amount} = toRefs(props)

const colorClasses = {
  green: 'text-green-600 dark:text-green-400',
  red: 'text-red-600 dark:text-red-400',
}

const percentegeTrand = computed(() => {
  if (props.amount === 0 || props.lastAmount === 0) return '∞%'
  const bigger = Math.max(props.amount, props.lastAmount)
  const lower = Math.min(props.amount, props.lastAmount)

  const ratio = ((bigger - lower) / lower) * 100;

  return `${Math.ceil(ratio)} %`;
})
const trendingUp = computed(() => props.amount >= props.lastAmount)
const icon = computed(() => trendingUp.value ? 'i-heroicons-arrow-trending-up' : 'i-heroicons-arrow-trending-down')
const colorClass = computed(() => colorClasses[props.color] ?? '')

const {currency} = useCurrency(amount);
</script>