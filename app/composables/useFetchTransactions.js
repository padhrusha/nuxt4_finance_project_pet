export const useFetchTransactions = async (period) => {
  const supabase = useSupabaseClient();

  const income = computed(() =>
    transactions.value.filter((tr) => tr.type === "Income"),
  );
  const expense = computed(() =>
    transactions.value.filter((tr) => tr.type === "Expense"),
  );

  const incomeCount = computed(() => income.value.length);
  const expenseCount = computed(() => expense.value.length);

  const incomeTotal = computed(() =>
    income.value.reduce((sum, transaction) => sum + transaction.amount, 0),
  );
  const expenseTotal = computed(() =>
    expense.value.reduce((sum, transaction) => sum + transaction.amount, 0),
  );

    const key = computed(
    () => `transactions-${period.value.from.toDateString(
  )}-${period.value.to.toDateString()}`
  );

   const { data: transactions, pending, refresh } = await
  useAsyncData(
    key.value,
    async () => {
      const { data } = await supabase
        .from('transactions')
        .select()
        .gte('created_at',
  period.value.from.toISOString())
        .lte('created_at', period.value.to.toISOString())
        .order('created_at', { ascending: false });
      return data ?? [];
    },
    { watch: [period, key], default: () => [] }
  );

  
  const transactionsGroupsByDate = computed(() => {
    let grouped = {};

    for (const transaction of transactions.value) {
      const date = transaction.created_at.split("T")[0];
      if (!grouped[date]) {
        grouped[date] = [];
      }

      grouped[date].push(transaction);
    }

    return grouped;
  });

  return {
    transactions: {
      all: transactions,
      grouped: {
        byDate: transactionsGroupsByDate
      },
      income,
      expense,
      incomeTotal,
      expenseTotal,
      incomeCount,
      expenseCount
    },
    refresh,
    pending,
  }
};
