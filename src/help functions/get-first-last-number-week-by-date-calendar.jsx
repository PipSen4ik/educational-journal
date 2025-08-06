import {transfer_day_of_week_calendar} from "./transfers-calendar";

const get_first_last_number_week_by_date_calendar = (currentFullDate) => {
    const firstWeekDayDate = currentFullDate.getDate() - transfer_day_of_week_calendar(currentFullDate.getDay()) + 1;
    const lastWeekDayDate = firstWeekDayDate + 6;
    return [firstWeekDayDate, lastWeekDayDate]
}

export default get_first_last_number_week_by_date_calendar;