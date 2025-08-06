import {transfer_day_of_week_calendar} from "./transfers-calendar"

const create_number_of_day_calendar = (currentDate) => {
    let dates = [];

    const firstDayCurrentDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDayCurrentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

    for (let i = firstDayCurrentDate.getDate(); i <= lastDayCurrentDate.getDate(); i++) {
        let date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i)

        if (i === firstDayCurrentDate.getDate()) {
            let lastDayPrevMonth = new Date(date.getFullYear(), date.getMonth() - 1, new Date(date.getFullYear(), date.getMonth(), 0 - (transfer_day_of_week_calendar(firstDayCurrentDate.getDay()) - 2)).getDate());
            for (let j = transfer_day_of_week_calendar(firstDayCurrentDate.getDay()); j > 1; j--) {
                dates.push({
                    fullDate: lastDayPrevMonth
                })

                lastDayPrevMonth = new Date(lastDayPrevMonth.getFullYear(), lastDayPrevMonth.getMonth(), lastDayPrevMonth.getDate() + 1);
            }
        }

        dates.push({
            fullDate: date
        })

        if (i === lastDayCurrentDate.getDate()) {
            let firstDayNextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);
            for (let j = transfer_day_of_week_calendar(lastDayCurrentDate.getDay()); j < 7; j++) {
                dates.push({
                    fullDate: firstDayNextMonth
                })

                firstDayNextMonth = new Date(firstDayNextMonth.getFullYear(), firstDayNextMonth.getMonth(), firstDayNextMonth.getDate() + 1);
            }
        }
    }

    return dates;
}

export default create_number_of_day_calendar;