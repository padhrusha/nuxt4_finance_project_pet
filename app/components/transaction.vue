<template>
  <div class="grid grid-cols-2 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100">
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-1.5">
        <UIcon name="i-heroicons-arrow-up-right" class="text-green-600" />
        <div>Salary</div>
      </div>
      <div>
        <UBadge color="neutral" variant="outline">Category</UBadge>
      </div>
    </div>
    <div class="flex items-center justify-end space-x-2">
      <div>
        {{ currency }}
      </div>
      <div>
        <button>
          <UDropdownMenu :items="items">
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-heroicons-ellipsis-horizontal"
            ></UButton>
          </UDropdownMenu>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const { currency } = useCurrency(300);

const items = [
  [
    {
      label: "Edit",
      icon: "i-heroicons-pencil-square-20-solid",
      onSelect() {console.log("Edit")},
    },
    {
      label: "Delete",
      icon: "i-heroicons-trash-20-solid",
      onSelect() {console.log("Delete")},
    },
  ],
];
</script>
