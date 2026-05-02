<template>
  <div
    class="grid grid-cols-3 py-4 border-b border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100"
  >
    <div class="flex items-center justify-between space-x-4 col-span-2">
      <div class="flex items-center space-x-1.5">
        <UIcon :name="icon" :class="iconColor" />
        <div>{{ transaction.description }}</div>
      </div>
      <div>
        <UBadge color="neutral" variant="outline" v-if="transaction.category">
          {{ transaction.category }}</UBadge
        >
      </div>
    </div>
    <div class="flex items-center justify-end space-x-2">
      <div>
        {{ currency }}
      </div>
      <div>
        <UDropdownMenu :items="items">
          <UButton
            :loading="isLoading"
            color="neutral"
            variant="ghost"
            icon="i-heroicons-ellipsis-horizontal"
          ></UButton>
        </UDropdownMenu>
        <TransactionModal
          v-model="isOpen"
          :transaction="transaction"
          @saved="emit('edited')"
        ></TransactionModal>
      </div>
    </div>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();
const { toastError, toastSuccess } = useAppToast();
const isOpen = ref(false);

const props = defineProps({
  transaction: Object,
});

const emit = defineEmits(["deleted", "edited"]);

const { currency } = useCurrency(props.transaction.amount);

const items = [
  [
    {
      label: "Edit",
      icon: "i-heroicons-pencil-square-20-solid",
      onSelect() {
        isOpen.value = true;
      },
    },
    {
      label: "Delete",
      icon: "i-heroicons-trash-20-solid",
      onSelect() {
        deleteTransaction();
      },
    },
  ],
];

const icon = computed(() =>
  isIncome.value ? "i-heroicons-arrow-up-right" : "i-heroicons-arrow-down-left",
);

const iconColor = computed(() =>
  isIncome.value ? "text-green-600" : "text-red-600",
);

const isIncome = computed(() => props.transaction?.type === "Income");

const isLoading = ref(false);

const deleteTransaction = async () => {
  isLoading.value = true;
  try {
    await supabase.from("transactions").delete().eq("id", props.transaction.id);

    emit("deleted", props.transaction.id);

    toastSuccess({
      title: "Transaction deleted",
    });
  } catch (error) {
    toastError({
      title: error,
    });
  } finally {
    isLoading.value = false;
  }
};
</script>
