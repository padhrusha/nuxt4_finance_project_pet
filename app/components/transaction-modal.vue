<template>
  <UModal v-model:open="isOpen">
    <template #header> {{ isEditing ? "Edit" : "Add" }} Transaction </template>
    <template #body>
      <UForm
        ref="form"
        :state="state"
        class="mb-4"
        :schema="schema"
        @submit.prevent="save"
      >
        <UFormField label="Transaction Type" class="mb-4" name="type">
          <USelect
            :disabled="isEditing"
            v-model="state.type"
            placeholder="Select the transaction type"
            :items="transactionTypes"
          ></USelect>
        </UFormField>
        <UFormField name="amount" label="Amount" class="mb-4">
          <UInput v-model="state.amount" type="number" placeholder="Amount" />
        </UFormField>
        <UFormField label="Transaction date" class="mb-4" name="createdAt">
          <UInput
            v-model="state.created_at"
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
        <UFormField
          label="Category"
          class="mb-4"
          v-if="state.type === 'Expense'"
        >
          <USelect
            name="category"
            v-model="state.category"
            placeholder="Select category"
            :items="categories"
          ></USelect>
        </UFormField>
        <UButton
          :loading="isLoading"
          type="submit"
          color="neutral"
          variant="solid"
          >Save</UButton
        >
      </UForm>
    </template>
  </UModal>
</template>

<script setup>
import { categories, transactionTypes } from "~/constants";
import * as z from "zod";

const isLoading = ref(false);
const supabase = useSupabaseClient();
const { toastError, toastSuccess } = useAppToast();

const defaultSchema = z.object({
  created_at: z.string(),
  description: z.string().optional(),
  amount: z.number().positive("Amount needs to be more than 0"),
});

const incomeSchema = z.object({
  type: z.literal("Income"),
});

const expenseSchema = z.object({
  type: z.literal("Expense"),
  category: z.enum(categories),
});

const investmentSchema = z.object({
  type: z.literal("Investment"),
});

const savingSchema = z.object({
  type: z.literal("Saving"),
});

const schema = z.intersection(
  z.discriminatedUnion("type", [
    incomeSchema,
    expenseSchema,
    investmentSchema,
    savingSchema,
  ]),
  defaultSchema,
);

const form = ref();

const props = defineProps({
  modelValue: Boolean,
  transaction: {
    type: Object,
    required: false,
  },
});

const isEditing = computed(() => !!props.transaction);

const initialState = isEditing.value
  ? {
      type: props.transaction.type,
      amount: props.transaction.amount,
      created_at: props.transaction.created_at.split("T")[0],
      description: props.transaction.description,
      category: props.transaction.category,
    }
  : {
      type: undefined,
      amount: 0,
      created_at: undefined,
      description: undefined,
      category: undefined,
    };

const state = reactive({ ...initialState });

const emit = defineEmits(["update:modelValue", "saved"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => {
    if (!value) resetForm();
    emit("update:modelValue", value);
  },
});

const resetForm = () => {
  Object.assign(state, initialState);
  form.value.clear();
};

const save = async () => {
  if (form.value.errors.length) return;
  isLoading.value = true;
  try {
    const { error } = await supabase
      .from("transactions")
      .upsert({ ...state, id: props.transaction?.id });

    if (error) throw error;

    toastSuccess({
      title: "Transaction saved",
    });

    isOpen.value = false;
    emit("saved");
  } catch (err) {
    toastError({
      title: "Transaction not saved",
      description: err.message,
    });
  } finally {
    isLoading.value = false;
  }
};
</script>
