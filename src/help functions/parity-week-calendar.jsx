const parity_week_calendar = (currentFullDate, currentDate) => {
    let d0 = currentFullDate.getTime(),

        d = new Date(new Date().getFullYear(), 0, 1),

        d1 = d.getTime(),

        dd = d.getDay(),

        re = Math.floor((d0 - d1) / 8.64e7) + (dd ? dd - 1 : 6);

    return ((Math.floor(re / 7) % 2) ? 'не' : '') + 'чётная';
}

export default parity_week_calendar;