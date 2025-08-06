import currentWeekSCSS from "../components/current week/list/current-weekSCSS.module.scss";
import currentWeekItemSCSS from "../components/current week/item/current-week-itemSCSS.module.scss";

const clearSelected = () => {
    const other_td = document.querySelectorAll(`table.${currentWeekSCSS.calendar} td`)
    other_td.forEach((item) => {
        if (item.childNodes[0]?.classList.contains(currentWeekItemSCSS.selected) || item.childNodes[1]?.classList.contains(currentWeekItemSCSS.selected)) {
            item.childNodes[0]?.classList.remove(currentWeekItemSCSS.selected);
            item.childNodes[1]?.classList.remove(currentWeekItemSCSS.selected);
        }
    })
}

export default clearSelected