class UI {
  constructor() {
    this.boxBudget = document.querySelector(".box-budget span");
    this.boxExpenses = document.querySelector(".box-expenses span");
    this.boxBalance = document.querySelector(".box-balance span");
    this.budgetText = document.querySelector('.budget input[type="text"]');
    this.budgetButton = document.querySelector('.budget input[type="button"]');
    this.expensesTitle = document.querySelector(
      '.expenses input[type="text"]:nth-of-type(1)'
    );

    this.expensesCost = document.querySelector(
      '.expenses input[type="text"]:nth-of-type(2)'
    );

    this.expensesButton = document.querySelector(
      '.expenses input[type="button"]'
    );
    this.listContainer = document.querySelector(".items");
  }
}

class Budget {
  constructor() {
    this.ui = new UI();

    this.totalBudget = Number(localStorage.getItem("totalBudget")) || 0;
    this.expenses = Number(localStorage.getItem("expenses")) || 0;

    const storedList = localStorage.getItem("expensesList");
    this.expensesList = storedList ? JSON.parse(storedList) : [];
    this.eventSetter();
    this.valuesSetter();
    this.listSetter();
  }
  valuesSetter() {
    this.ui.boxBudget.textContent = this.totalBudget;
    this.ui.boxExpenses.textContent = this.expenses;
    this.ui.boxBalance.textContent = this.totalBudget - this.expenses;
  }
  eventSetter() {
    this.ui.budgetButton.onclick = () => {
      this.budgetButtonHandel();
    };
    this.ui.expensesButton.onclick = () => {
      this.expensesButtonHandel();
    };

    this.ui.listContainer.addEventListener("click", (e) =>
      this.listClickHandler(e)
    );
  }

  listClickHandler(e) {
    const item = e.target.closest(".item");
    if (!item) return;

    const id = Number(item.dataset.id);

    if (e.target.closest(".delete")) {
      this.deleteItem(id);
    }

    if (e.target.closest(".edit")) {
      this.editItem(id);
    }
  }
  editItem(id) {
    this.ui.expensesTitle.focus();
    this.deleteItem(id);
  }
  deleteItem(id) {
    const index = this.expensesList.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.expenses -= this.expensesList[index].cost;
      this.expensesList.splice(index, 1); // Remove from array
      this.listSetter();
      this.valuesSetter();
      this.saveToLocalStorage();
    }
  }
  expensesButtonHandel() {
    const value = Number(this.ui.expensesCost.value);
    if (isNaN(value) || value <= 0) {
      alert("Please enter a valid Cost");
      return;
    }
    const title = this.ui.expensesTitle.value;
    if (!title.trim() || !isNaN(title)) {
      alert("Please enter a valid title");
      return;
    }
    this.expenses += value;
    this.expensesList.push({ id: Date.now(), title: title, cost: value });

    this.valuesSetter();
    this.listSetter();
    this.ui.expensesCost.value = "";
    this.ui.expensesTitle.value = "";
    this.saveToLocalStorage();
  }
  listSetter() {
    let html = "";
    this.expensesList.forEach((expen) => {
      html += `<div
            class="item bg-slate-200 p-4 rounded-sm border-l-6 border-solid border-blue-700 flex flex-row justify-between"
            data-id="${expen.id}"
          >
            <div class="data flex flex-row justify-between flex-1">
              <p class="title">${expen.title}</p>
              <span class="money">${expen.cost}</span>
            </div>
            <div class="buttons flex flex-row justify-end gap-4 flex-1">
              <span class="edit text-blue-600"
                ><i class="fa-solid fa-pen-to-square"></i></span
              ><span class="delete text-blue-600"
                ><i class="fa-solid fa-trash-can"></i
              ></span>
            </div>
          </div>`;
    });
    this.ui.listContainer.innerHTML = html;
  }

  saveToLocalStorage() {
    localStorage.setItem("totalBudget", this.totalBudget);
    localStorage.setItem("expenses", this.expenses);
    localStorage.setItem("expensesList", JSON.stringify(this.expensesList));
  }
  budgetButtonHandel() {
    const value = Number(this.ui.budgetText.value);

    if (!value || value < 0) {
      alert("Please enter a valid budget");
      return;
    }

    this.totalBudget = value;
    this.saveToLocalStorage();
    this.valuesSetter();
    this.ui.budgetText.value = "";
  }
}

window.onload = function () {
  let budgetApp = new Budget();
};
