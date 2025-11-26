document.addEventListener("DOMContentLoaded", () => {
	const tabs = document.querySelector(".tabs");

    if (tabs) {
        tabs.addEventListener("click", (e) => {
            e.preventDefault();

            const activeClass = "active";
            const tabsContent = tabs.querySelectorAll(".tabs__content");
            let activeIndex = "";

            if (!e.target.classList.contains(activeClass)) {
                tabs.querySelectorAll(`.${activeClass}`).forEach(activeTab => activeTab.classList.remove(activeClass));
                e.target.classList.add(activeClass);
                activeIndex = [...tabs.querySelectorAll(".tabs__item")].indexOf(tabs.querySelector(`.${activeClass}`));
                tabsContent[activeIndex].classList.add(activeClass);
            }
        });
    }
});
