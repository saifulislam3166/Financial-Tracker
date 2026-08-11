/* MyFinance - Advanced Financial Planner
   Part 1 of 4
   Data is stored in localStorage until Supabase is connected.
*/

const KEY = "myfinance_v2";

const defaultData = {
  budget: {
    income: 45000,
    items: [
      ["Rent & others", 5000],
      ["Home", 5000],
      ["Personal khoros", 2000],
      ["Food Bill", 2000],
      ["Ferdous", 5000],
      ["BIMA", 5000],
      ["get together", 0],
      ["mobile bill", 700],
      ["FCCS", 0],
      ["Rojina", 10000],
      ["Office Lunch", 1000],
      ["DP Mart", 10000],
      ["Metlife", 3000],
      ["Stock", 0],
      ["Rubel", 0]
    ]
  },

  liabilities: [
    {
      name: "Rojina",
      loan: 230000,
      paid: 80000
    },
    {
      name: "Nazrul",
      loan: 50000,
      paid: 50000
    },
    {
      name: "Piash",
      loan: 4450,
      paid: 0
    },
    {
      name: "FCCS",
      loan: 50000,
      paid: 0
    },
    {
      name: "DP Mart",
      loan: 50000,
      paid: 0
    }
  ],

  repayments: [
    ["Aug 2026", "Nazrul", 50000],
    ["Sep 2026", "Rojina", 20000],
    ["Oct 2026", "FCCS", 25000],
    ["Nov 2026", "FCCS", 25000],
    ["Dec 2026", "Rojina", 20000],
    ["Jan 2027", "Rojina", 20000],
    ["Feb 2027", "Rojina", 20000],
    ["Mar 2027", "Rojina", 20000],
    ["Apr 2027", "Rojina", 20000],
    ["May 2027", "Rojina", 20000],
    ["Jun 2027", "Rojina", 27000]
  ],

  emergency: [
    {
      institute: "EBL",
      product: "DPS",
      amount: 0,
      remarks: ""
    },
    {
      institute: "Jibon Bima Corporation",
      product: "Pension Bima",
      amount: 0,
      remarks: ""
    },
    {
      institute: "EBL",
      product: "Medical Fund",
      amount: 0,
      remarks: ""
    }
  ],

  savings: [
    {
      institute: "FCCS",
      product: "Co-operative Society",
      amount: 114000,
      remarks: ""
    },
    {
      institute: "SLI",
      product: "BIMA",
      amount: 60000,
      remarks: ""
    },
    {
      institute: "LankaBangla",
      product: "SIP",
      amount: 0,
      remarks: ""
    }
  ],

  investments: [
    {
      stock: "SQURPHARMA",
      buy: 223.9,
      qty: 2,
      amount: 447.8,
      remarks: ""
    },
    {
      stock: "DP Mart",
      buy: 0,
      qty: 0,
      amount: 50000,
      remarks: "Direct Investment"
    }
  ],

  goals: [
    {
      name: "Soil",
      target: 100000,
      current: 0,
      year: 2029,
      remarks: ""
    },
    {
      name: "Buy GOLD",
      target: 150000,
      current: 0,
      year: 2032,
      remarks: ""
    },
    {
      name: "Build Home",
      target: 1500000,
      current: 0,
      year: 2035,
      remarks: ""
    },
    {
      name: "Buy Land",
      target: 2000000,
      current: 0,
      year: 2040,
      remarks: ""
    }
  ],

  stocks: [
    [
      "SQURPHARMA",
      "Pharmaceuticals",
      220.5,
      1.2,
      27.04,
      25,
      20,
      19,
      15,
      9,
      10
    ],

    [
      "MARICO",
      "Pharmaceuticals",
      2752.5,
      20.75,
      206.09,
      25,
      20,
      20,
      15,
      10,
      8
    ],

    [
      "LHB",
      "Ceramics",
      58.6,
      0.4,
      3.88,
      24,
      18,
      19,
      14,
      8,
      8
    ],

    [
      "BERGERPBL",
      "Miscellaneous",
      1397.5,
      6,
      85.32,
      24,
      18,
      17,
      14,
      8,
      9
    ],

    [
      "LINDEBD",
      "Fuel & Power",
      734,
      4.2,
      56.84,
      25,
      17,
      17,
      15,
      8,
      8
    ],

    [
      "BXPHARMA",
      "Pharmaceuticals",
      145.8,
      0.35,
      20.75,
      24,
      18,
      17,
      15,
      7,
      8
    ],

    [
      "GP",
      "Telecommunication",
      260,
      1.7,
      21.04,
      25,
      16,
      16,
      15,
      9,
      7
    ],

    [
      "EASTRNLUB",
      "Fuel & Power",
      2069.5,
      1.3,
      38.19,
      24,
      19,
      20,
      14,
      3,
      7
    ],

    [
      "UNILEVERCL",
      "Food",
      2053.4,
      4.4,
      70.18,
      25,
      18,
      17,
      15,
      5,
      7
    ],

    [
      "RECKITTBEN",
      "Pharmaceuticals",
      3307.8,
      17.3,
      172.93,
      25,
      14,
      17,
      15,
      8,
      6
    ],

    [
      "IBNSINA",
      "Pharmaceuticals",
      320.4,
      0.64,
      20.27,
      24,
      17,
      16,
      14,
      5,
      8
    ],

    [
      "WALTONHIL",
      "Engineering",
      393,
      1.75,
      25.72,
      22,
      12,
      11,
      14,
      8,
      9
    ],

    [
      "ROBI",
      "Telecommunication",
      32.7,
      0.175,
      1.79,
      12,
      15,
      18,
      13,
      7,
      8
    ],

    [
      "ACIFORMULA",
      "Pharmaceuticals",
      173.4,
      0.25,
      11.01,
      18,
      13,
      16,
      13,
      4,
      8
    ],

    [
      "BATBC",
      "Tobacco",
      236.2,
      0.3,
      15.3,
      22,
      9,
      9,
      15,
      6,
      7
    ],

    [
      "DESCO",
      "Fuel & Power",
      25.8,
      0.15,
      3.61,
      22,
      10,
      11,
      13,
      4,
      8
    ],

    [
      "MATINSPINN",
      "Textile",
      55.4,
      0.35,
      4.7,
      20,
      10,
      10,
      11,
      8,
      8
    ],

    [
      "SAIHAMCOT",
      "Textile",
      21.5,
      0.07,
      1.05,
      18,
      10,
      8,
      11,
      6,
      6
    ],

    [
      "BATASHOE",
      "Tannery",
      898.6,
      2.48,
      108,
      24,
      14,
      2,
      11,
      4,
      3
    ],

    [
      "AMANFEED",
      "Miscellaneous",
      38,
      0.115,
      0.77,
      18,
      11,
      4,
      7,
      5,
      5
    ],

    [
      "LOVELLO",
      "Foods",
      70.1,
      0.16,
      4.08,
      8,
      5,
      15,
      12,
      2,
      6
    ],

    [
      "MLDYEING",
      "Textile",
      18,
      0.005,
      0.02,
      10,
      3,
      2,
      5,
      1,
      4
    ],

    [
      "DESHBANDHU",
      "Engineering",
      23.4,
      0,
      -3.93,
      8,
      2,
      1,
      4,
      0,
      3
    ],

    [
      "FUWANGCER",
      "Ceramics",
      16.6,
      0,
      -2.42,
      5,
      1,
      2,
      4,
      0,
      3
    ]
  ]
};

let data = loadData();

let cashChart = null;
let allocationChart = null;

function loadData() {
  try {
    const saved = localStorage.getItem(KEY);

    if (saved) {
      return JSON.parse(saved);
    }

    return structuredClone(defaultData);

  } catch (error) {
    console.error("Unable to load saved data:", error);

    return structuredClone(defaultData);
  }
}

function saveData() {
  localStorage.setItem(KEY, JSON.stringify(data));

  if (typeof renderAll === "function") {
    renderAll();
  }

  if (typeof toast === "function") {
    toast("Saved successfully");
  }
}

function money(value) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
}

function num(value) {
  return Number(value) || 0;
}

function esc(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    function (m) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[m];
    }
  );
}

function toast(message) {
  const element = document.getElementById("toast");

  if (!element) return;

  element.textContent = message;
  element.classList.add("show");

  setTimeout(function () {
    element.classList.remove("show");
  }, 1800);
}// ===============================
// NAVIGATION & BASIC CONTROLS
// ===============================

document.querySelectorAll(".nav-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    go(button.dataset.page);
  });
});

function go(page) {
  document.querySelectorAll(".page").forEach(function (element) {
    element.classList.remove("active");
  });

  const selectedPage = document.getElementById("page-" + page);

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  document.querySelectorAll(".nav-btn").forEach(function (button) {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  const titles = {
    dashboard: "Dashboard",
    budget: "Monthly Budget",
    liabilities: "Liabilities",
    emergency: "Emergency Fund",
    savings: "Savings",
    investment: "Investment",
    stocks: "Stock Analysis",
    goals: "Goals"
  };

  const titleElement = document.getElementById("pageTitle");

  if (titleElement) {
    titleElement.textContent = titles[page] || "Dashboard";
  }

  const sidebar = document.getElementById("sidebar");

  if (sidebar) {
    sidebar.classList.remove("open");
  }

  renderAll();
}


// ===============================
// MOBILE MENU
// ===============================

const menuButton = document.getElementById("menuBtn");

if (menuButton) {
  menuButton.addEventListener("click", function () {
    const sidebar = document.getElementById("sidebar");

    if (sidebar) {
      sidebar.classList.toggle("open");
    }
  });
}


// ===============================
// RESET SAMPLE DATA
// ===============================

const resetButton = document.getElementById("resetBtn");

if (resetButton) {
  resetButton.addEventListener("click", function () {

    const confirmed = confirm(
      "Reset all MyFinance data to the original workbook sample values?"
    );

    if (!confirmed) {
      return;
    }

    data = structuredClone(defaultData);

    saveData();

    toast("Data reset successfully");
  });
}


// ===============================
// QUICK ADD
// ===============================

const quickAddButton = document.getElementById("quickAdd");

if (quickAddButton) {

  quickAddButton.addEventListener("click", function () {

    openModal(
      "Quick Add",
      `
      <div class="form-grid">

        <div class="form-group">
          <label>Type</label>

          <select id="qaType">

            <option value="saving">
              Saving
            </option>

            <option value="emergency">
              Emergency Fund
            </option>

            <option value="investment">
              Investment
            </option>

            <option value="goal">
              Goal
            </option>

            <option value="liability">
              Liability
            </option>

          </select>
        </div>

        <div class="form-group">

          <label>Amount</label>

          <input
            id="qaAmount"
            type="number"
            min="0"
            placeholder="Enter amount"
          >

        </div>

      </div>

      <div class="form-actions">

        <button
          class="primary-btn"
          id="qaSave"
        >
          Save
        </button>

      </div>
      `
    );

  });

}


// ===============================
// QUICK ADD SAVE
// ===============================

document.addEventListener("click", function (event) {

  if (event.target.id !== "qaSave") {
    return;
  }

  const typeElement = document.getElementById("qaType");
  const amountElement = document.getElementById("qaAmount");

  if (!typeElement || !amountElement) {
    return;
  }

  const type = typeElement.value;
  const amount = num(amountElement.value);


  if (amount < 0) {
    alert("Amount cannot be negative.");
    return;
  }


  if (type === "saving") {

    data.savings.push({
      institute: "New",
      product: "Savings",
      amount: amount,
      remarks: ""
    });

  }


  if (type === "emergency") {

    data.emergency.push({
      institute: "New",
      product: "Emergency Fund",
      amount: amount,
      remarks: ""
    });

  }


  if (type === "investment") {

    data.investments.push({
      stock: "New Asset",
      buy: 0,
      qty: 0,
      amount: amount,
      remarks: ""
    });

  }


  if (type === "goal") {

    data.goals.push({
      name: "New Goal",
      target: amount,
      current: 0,
      year: new Date().getFullYear() + 1,
      remarks: ""
    });

  }


  if (type === "liability") {

    data.liabilities.push({
      name: "New Liability",
      loan: amount,
      paid: 0
    });

  }


  closeModal();

  saveData();

});


// ===============================
// BUDGET CALCULATIONS
// ===============================

function budgetTotals() {

  const expense =
    data.budget.items.reduce(
      function (total, item) {
        return total + num(item[1]);
      },
      0
    );


  const saving =
    data.budget.items
      .filter(function (item) {

        return [
          "BIMA",
          "FCCS",
          "Metlife"
        ].includes(item[0]);

      })
      .reduce(function (total, item) {

        return total + num(item[1]);

      }, 0);


  const investment =
    data.budget.items
      .filter(function (item) {

        return item[0] === "Stock";

      })
      .reduce(function (total, item) {

        return total + num(item[1]);

      }, 0);


  const debt =
    data.budget.items
      .filter(function (item) {

        return [
          "Rojina",
          "DP Mart"
        ].includes(item[0]);

      })
      .reduce(function (total, item) {

        return total + num(item[1]);

      }, 0);


  const cashflow =
    num(data.budget.income) - expense;


  return {
    expense: expense,
    saving: saving,
    investment: investment,
    debt: debt,
    cashflow: cashflow
  };

}


// ===============================
// 60-MONTH FINANCIAL PROJECTION
// ===============================

function projection() {

  const result = [];

  let salary = num(data.budget.income);

  let expense = budgetTotals().expense;

  let debt =
    data.liabilities.reduce(
      function (total, item) {

        return total +
          num(item.loan) -
          num(item.paid);

      },
      0
    );


  let portfolio = 0;

  let emergency = 0;


  for (let month = 1; month <= 60; month++) {


    // Salary grows 10% every year
    if (
      month > 1 &&
      (month - 1) % 12 === 0
    ) {

      salary *= 1.10;

      expense *= 1.05;

    }


    // Debt repayment
    const debtPayment =
      debt > 0
        ? Math.min(5000, debt)
        : 0;

    debt =
      Math.max(
        0,
        debt - debtPayment
      );


    // SIP
    const sip =
      month < 40
        ? 1000
        : 8000;


    // Emergency fund contribution
    const emergencyContribution =
      month < 40
        ? 0
        : 2000;


    // Investment growth
    portfolio =
      portfolio * 1.01 +
      sip;


    // Emergency fund
    emergency +=
      emergencyContribution;


    // Net worth
    const netWorth =
      portfolio +
      emergency -
      debt;


    result.push({

      month: month,

      salary: salary,

      expense: expense,

      debtPay: debtPayment,

      sip: sip,

      debt: debt,

      emergency: emergency,

      portfolio: portfolio,

      net: netWorth

    });

  }


  return result;

}


// ===============================
// DASHBOARD
// ===============================

function renderDashboard() {

  const budget = budgetTotals();


  const debt =
    data.liabilities.reduce(
      function (total, item) {

        return total +
          Math.max(
            0,
            num(item.loan) -
            num(item.paid)
          );

      },
      0
    );


  const emergency =
    data.emergency.reduce(
      function (total, item) {

        return total +
          num(item.amount);

      },
      0
    );


  const savings =
    data.savings.reduce(
      function (total, item) {

        return total +
          num(item.amount);

      },
      0
    );


  const investment =
    data.investments.reduce(
      function (total, item) {

        return total +
          num(item.amount);

      },
      0
    );


  const goals =
    data.goals.reduce(
      function (total, item) {

        return total +
          num(item.target);

      },
      0
    );


  const goalCurrent =
    data.goals.reduce(
      function (total, item) {

        return total +
          num(item.current);

      },
      0
    );


  const currentNetWorth =
    investment +
    savings +
    emergency -
    debt;


  // Dashboard cards

  setText(
    "dashDebt",
    money(debt)
  );

  setText(
    "dashEmergency",
    money(emergency)
  );

  setText(
    "dashSavings",
    money(savings)
  );

  setText(
    "dashInvestment",
    money(investment)
  );

  setText(
    "dashGoals",
    money(goals)
  );

  setText(
    "heroNetWorth",
    money(currentNetWorth)
  );


  // KPIs

  setText(
    "kpiIncome",
    money(data.budget.income)
  );

  setText(
    "kpiExpense",
    money(budget.expense)
  );

  setText(
    "kpiSavings",
    money(
      Math.max(
        0,
        budget.cashflow
      )
    )
  );


  const savingsRate =
    data.budget.income
      ? Math.max(
          0,
          budget.cashflow
        ) /
        data.budget.income *
        100
      : 0;


  setText(
    "kpiRate",
    savingsRate.toFixed(1) + "%"
  );


  const debtToIncome =
    data.budget.income
      ? debt /
        data.budget.income *
        100
      : 0;


  setText(
    "kpiDti",
    debtToIncome.toFixed(1) + "%"
  );


  const goalProgress =
    goals
      ? goalCurrent /
        goals *
        100
      : 0;


  setText(
    "kpiGoal",
    Math.min(
      100,
      goalProgress
    ).toFixed(1) + "%"
  );


  // =============================
  // CASH FLOW CHART
  // =============================

  const projectionData =
    projection();


  const chartData =
    projectionData.filter(
      function (_, index) {

        return index % 6 === 0;

      }
    );


  const labels =
    chartData.map(
      function (item) {

        return "M" + item.month;

      }
    );


  const incomeData =
    chartData.map(
      function (item) {

        return item.salary;

      }
    );


  const expenseData =
    chartData.map(
      function (item) {

        return item.expense;

      }
    );


  const netWorthData =
    chartData.map(
      function (item) {

        return item.net;

      }
    );


  const cashCanvas =
    document.getElementById(
      "cashflowChart"
    );


  if (
    cashCanvas &&
    typeof Chart !== "undefined"
  ) {

    if (cashChart) {
      cashChart.destroy();
    }


    cashChart =
      new Chart(
        cashCanvas,
        {

          type: "line",

          data: {

            labels: labels,

            datasets: [

              {
                label: "Income",
                data: incomeData,
                tension: 0.3
              },

              {
                label: "Expenses",
                data: expenseData,
                tension: 0.3
              },

              {
                label: "Net Worth",
                data: netWorthData,
                tension: 0.3
              }

            ]

          },

          options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

              legend: {
                position: "bottom"
              }

            },

            scales: {

              y: {

                ticks: {

                  callback: function (value) {

                    return "৳" +
                      Number(value)
                        .toLocaleString();

                  }

                }

              }

            }

          }

        }
      );

  }

}