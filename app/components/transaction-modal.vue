<template>
  <UModal v-model:open="isOpen">
    <template #header> Add Transaction </template>
    <template #body>
      <UForm class="mb-4">
        <UFormField label="Transaction Type" class="mb-4">
          <USelect placeholder="Select the transaction type" :items="transactionTypes"></USelect>
        </UFormField>
        <UFormField label="Amount" class="mb-4">
          <UInput type="number" placeholder="Amount" />
        </UFormField>
        <UFormField label="Transaction date" class="mb-4">
          <UInput
            type="date"
            placeholder="Created"
            icon="i-heroicons-calendar-days-20-solid"
          />
        </UFormField>
        <UFormField label="Description" class="mb-4">
          <UInput placeholder="Description..." />
        </UFormField>
        <UFormField label="Category" class="mb-4">
          <USelect placeholder="Select category" :items="categories"></USelect>
        </UFormField>

        <UButton type="submit" color="neutral" variant="solid">Save</UButton>
      </UForm>
    </template>
  </UModal>
</template>

<script setup>
import { categories, transactionTypes } from "~/constants";

const props = defineProps({
  modelValue: Boolean,
});

const emit = defineEmits(["update:modelValue"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});
</script>
