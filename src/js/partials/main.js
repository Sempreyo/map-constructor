document.addEventListener("DOMContentLoaded", () => {
	const tabsElement = document.querySelector(".tabs");

    if (tabsElement) {
        const tabs = tabsElement.querySelector(".tabs__items");

        tabs.addEventListener("click", (e) => {
            e.preventDefault();

            const activeClass = "active";
            const tabsContent = tabsElement.querySelectorAll(".tabs__content");
            let activeIndex = "";

            if (!e.target.classList.contains(activeClass)) {
                tabsElement.querySelectorAll(`.${activeClass}`).forEach(activeTab => activeTab.classList.remove(activeClass));
                e.target.classList.add(activeClass);
                activeIndex = [...tabsElement.querySelectorAll(".tabs__item")].indexOf(tabsElement.querySelector(`.${activeClass}`));
                tabsContent[activeIndex].classList.add(activeClass);
            }
        });
    }

    // Добавление новой группы
    const addGroupButton = document.querySelector(".form__add-group");

    if (addGroupButton) {
        const groupsElement = document.getElementById("group");

        addGroupButton.addEventListener("click", (e) => {
            e.preventDefault();

            groupsElement.insertAdjacentHTML("beforeend", `
                <div class="group-item">
                        <div class="group-item__wrapper">
                          <div class="group-item__title">Недвижимость</div>
                          <div class="group-item__buttons">
                            <div class="group-item__button">
                              <svg width="20" height="20">
                                <use xlink:href="./images/sprite.svg#plus"></use>
                              </svg>
                            </div>
                            <div class="group-item__button">
                              <svg width="20" height="20">
                                <use xlink:href="./images/sprite.svg#edit"></use>
                              </svg>
                            </div>
                            <div class="group-item__button">
                              <svg width="20" height="20">
                                <use xlink:href="./images/sprite.svg#close"></use>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
            `);
        });
    }

    // Перетаскивание элементов структуры карты
    const groups = document.querySelectorAll(".group");

    if (groups && groups.length > 0) {
        for (let i = 0; i < groups.length; i++) {
            new Sortable(groups[i], {
                group: "nested",
                animation: 150,
                fallbackOnBody: true,
                swapThreshold: 0.65
            });
        }
    }
});
