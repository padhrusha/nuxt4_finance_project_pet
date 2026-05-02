import { endOfDay, endOfMonth, endOfYear, startOfDay, startOfMonth, startOfYear, sub } from "date-fns";

export const useSelectedTimePeriod = (period) => {
  const currentDate = new Date();
  const current = computed( () => {
    switch (period.value) {
      case "Yearly": {
        return {
            from: startOfYear(currentDate),
            to: endOfYear(currentDate),
        };
      }
      case "Monthly": {
        return {
            from: startOfMonth(currentDate),
            to: endOfMonth(currentDate),
        };
      }
      case "Daily": {
        return {
            from: startOfDay(currentDate),
            to: endOfDay(currentDate),
        };
      }
    }
  });

  const previous = computed( () => {
    switch (period.value) {
      case "Yearly": {
        return {
            from: startOfYear(sub(currentDate, {years: 1})),
            to: endOfYear(sub(currentDate, {years: 1})),
        };
      }
      case "Monthly": {
        return {
            from: startOfMonth(sub(currentDate, {months: 1})),
            to: endOfMonth(sub(currentDate, {months: 1})),
        };
      }
      case "Daily": {
        return {
            from: startOfDay(sub(currentDate, {days: 1})),
            to: endOfDay(sub(currentDate, {days: 1})),
        };
      }
    }
  });

  return {current, previous};
};
