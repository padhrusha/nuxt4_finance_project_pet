<template>
  <UModal v-model:open="isOpen">
    <template #header> Add Transaction </template>
    <template #body>
      <UForm ref="form" :state="state" class="mb-4" :schema="schema" @submit.prevent="save">
        <UFormField label="Transaction Type" class="mb-4"  name="type">
          <USelect
            v-model="state.type"
            placeholder="Select the transaction type"
            :items="transactionTypes"
          ></USelect>
        </UFormField>
        <UFormField name="amount" label="Amount" class="mb-4">
          <UInput
            
            v-model="state.amount"
            type="number"
            placeholder="Amount"
          />
        </UFormField>
        <UFormField label="Transaction date" class="mb-4" name="createdAt">
          <UInput
            
            v-model="state.createdAt"
            type="date"
            placeholder="Created"
            icon="i-heroicons-calendar-days-20-solid"
          />
        </UFormField>
        <UFormField label="Description" class="mb-4">
          <UInput
            name="description"
            v-model="state.description"
            placeholder="Description..."
          />
        </UFormField>
        <UFormField label="Category" class="mb-4" v-if="state.type === 'Expense'">
          <USelect
            name="category"
            v-model="state.category"
            placeholder="Select category"
            :items="categories"
          ></USelect>
        </UFormField>
        <UButton type="submit" color="neutral" variant="solid">Save</UButton>
      </UForm>
    </template>
  </UModal>
</template>

<script setup>
import { categories, transactionTypes } from "~/constants";
import * as z from 'zod'

const defaultSchema = z.object({
  createdAt: z.string(),
  description: z.string().optional(),
  amount: z.number().positive('Amount needs to be more than 0'),
})

const incomeSchema = z.object ({
  type: z.literal('Income')
})

const expenseSchema  = z.object({
  type: z.literal('Expense'),
  category: z.enum(categories)
})

const investmentSchema = z.object ({
  type: z.literal('Investment')
})

const savingSchema = z.object ({
  type: z.literal('Saving')
})


const schema = z.intersection (
  z.discriminatedUnion('type', [incomeSchema, expenseSchema, investmentSchema, savingSchema]),
  defaultSchema
)

const form = ref();


const props = defineProps({
  modelValue: Boolean,
});

const state = reactive({
  type: undefined,
  amount: 0,
  createdAt: undefined,
  description: undefined,
  category: undefined,
});

const emit = defineEmits(["update:modelValue"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const save = async() => {
  form.value.validate();
}
</script>
