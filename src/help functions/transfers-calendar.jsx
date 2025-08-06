export const transfer_day_of_week_calendar = (dayOfWeekNumber) => {
    const dayOfWeek = {
        0: 7,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6
    }
    return dayOfWeek[dayOfWeekNumber]
}

export const transfer_day_of_week_to_word_calendar = (dayOfWeekNumber) => {
    const dayOfWeekToWord = {
        1: "Понедельник",
        2: "Вторник",
        3: "Среда",
        4: "Четверг",
        5: "Пятница",
        6: "Суббота",
        7: "Воскресенье"
    }
    return dayOfWeekToWord[transfer_day_of_week_calendar(dayOfWeekNumber)]
}

export const transfer_number_of_month_to_word_calendar = (numberOfMonth, declination) => {
    if (declination) {
        const months = {
            0: "Января",
            1: "Февраля",
            2: "Марта",
            3: "Апреля",
            4: "Мая",
            5: "Июня",
            6: "Июля",
            7: "Августа",
            8: "Сентября",
            9: "Октября",
            10: "Ноября",
            11: "Декабря"
        }
        return months[numberOfMonth]
    } else {
        const months = {
            0: "Январь",
            1: "Февраль",
            2: "Март",
            3: "Апрель",
            4: "Май",
            5: "Июнь",
            6: "Июль",
            7: "Август",
            8: "Сентябрь",
            9: "Октябрь",
            10: "Ноябрь",
            11: "Декабрь"
        }
        return months[numberOfMonth]
    }
}