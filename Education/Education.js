//*Handle toggle dropdowns
let dropdownsStatus = [false, false, false]
function DropdownHandler(dropdownId) {
    const dropdown = document.getElementById(`dropdown-${dropdownId}`)
    const dropdownIcon = document.getElementById(`dropdownIcon-${dropdownId}`)
    if (!dropdownsStatus[dropdownId - 1]) {
        dropdown.classList.remove("grid-rows-[0fr]")
        dropdown.classList.add("grid-rows-[1fr]")
    }
    else {
        dropdown.classList.remove("grid-rows-[1fr]")
        dropdown.classList.add("grid-rows-[0fr]")
    }
    dropdownIcon.classList.toggle("rotate-180")
    dropdownsStatus[dropdownId - 1] = !dropdownsStatus[dropdownId - 1]
}
//!-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//*Handle navigate to read article pages
function Navigate(dropdownId, topic) {
    const chapter = (dropdownId == 1 ? "fundamentals" : dropdownId == 2 ? "intervals" : dropdownId == 3 ? "scales" : "")
    setTimeout(() => {
        window.location.href = `/Education/read/?chapter=${chapter}&topic=${topic}`
    }, 1000);
}
//!-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const selectedSectionHeader = document.querySelector(".header__sections__education");
const selectedSectionDropdown = document.querySelector("#educationPart");
(function () {
    selectedSectionHeader.classList.add("selectedDiv");
    selectedSectionDropdown.classList.add("selectedDiv");
})();