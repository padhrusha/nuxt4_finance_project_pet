<template>
  <UForm :state = state :schema="schema" @submit.prevent="saveSettings">
    <UFormField label="Transaction View" class="mb-4" help="Choose how you would like to view your transactions">
      <USelect class="w-48" v-model="state.transactionView" :items="transactionViewOptions"></USelect>
    </UFormField>
     <UButton
      type="submit"
      color="neutral"
      variant="solid"
      label="Save"
      :loading="pending"
      :disable="pending"
    ></UButton>
  </UForm>
</template>

<script setup>
import {z} from 'zod'
import {transactionViewOptions} from '~/constants'

const supabase = useSupabaseClient();
const user = useSupabaseUser();
const {toastSuccess, toastError} = useAppToast();
const pending = ref(false)
console.log(user.value)
const state = ref({
  transactionView: user.value.user_metadata?.transaction_view ?? transactionViewOptions[1]
});
const schema = z.object({
  transactionView: z.enum(transactionViewOptions)
})

const saveSettings = async () => {
  pending.value = true;

  try {
    const {error} = await supabase.auth.updateUser(
      {
        data: {
          transaction_view: state.value.transactionView
        }
      }
    )

    if(error) throw error;
    toastSuccess({
      title: "Settings updated"
    })

  } catch (err) {
    toastError({
      title: 'Error updating settings',
      description: err.message
    })
  } finally {
    pending.value = false;
  }
}
</script>