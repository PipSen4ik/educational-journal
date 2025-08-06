const number_of_the_week_by_date_calendar = (currentFullDate, date) => {
    const tempDate = new Date(currentFullDate.getFullYear(), currentFullDate.getMonth(), date);
    return Math.ceil((tempDate.getDate() - (tempDate.getDay() ? tempDate.getDay() : 7)) / 7) + 1;
}

export default number_of_the_week_by_date_calendar;