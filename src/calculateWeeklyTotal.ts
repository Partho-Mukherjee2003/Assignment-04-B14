const calculateWeeklyTotal = (expenses:number[]):number => {
    const total = expenses.reduce((sum, num) => sum + num, 0)
    return total
};
