const week_count_calendar = (currentFullDate) => {
    const tempDate = new Date(currentFullDate.getFullYear(), currentFullDate.getMonth() + 1, 0);
    return Math.ceil((tempDate.getDate() - (tempDate.getDay() ? tempDate.getDay() : 7)) / 7) + 1;
}

export default week_count_calendar;