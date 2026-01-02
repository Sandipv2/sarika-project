new gridjs.Grid({
  columns: [
    {
      name: "Applicant Name",
      formatter: (name) =>
        gridjs.html(`
            <div class="d-flex align-items-center gap-2">
                <a href="#" class="fw-semibold text-primary">${name}</a>
                <i class="bi bi-box-arrow-up-right text-muted small"></i>
            </div>
            `),
    },

    {
      name: "Offer",
      formatter: () =>
        gridjs.html(
          `<button class="btn btn-outline-primary btn-sm">Edit</button>`
        ),
    },

    {
      name: "Approval",
      formatter: () =>
        gridjs.html(
          `<button class="btn btn-outline-primary btn-sm">Initiate</button>`
        ),
    },

    {
      name: "Forms Submitted",
      formatter: (cell) =>
        gridjs.html(`
            <span class="badge rounded-pill bg-danger-subtle text-danger px-3">
                ${cell}
            </span>
            `),
    },

    {
      name: "Offer Initiated",
    },

    {
      name: "Approved On",
      formatter: () => "—",
    },

    {
      name: "Released On",
      formatter: () => "NA",
    },

    {
      name: "Joining On",
      formatter: (date) =>
        gridjs.html(`
            <span class="badge rounded-pill bg-danger-subtle text-danger px-3">
                ${date}
            </span>
            `),
    },

    {
      name: "HM / TA SPOC",
      formatter: (cell) =>
        gridjs.html(`
            <div class="d-flex justify-content-center gap-1">
                ${cell
                  .map((i) => `<span class="avatar-circle">${i}</span>`)
                  .join("")}
            </div>
            `),
    },

    {
      name: "For Requisition",
      formatter: (cell) =>
        gridjs.html(`
            <a href="#" class="text-primary text-decoration-none">
                ${cell}
            </a>
        `),
    },

    {
      name: "Org Unit",
    },
  ],

  data: [
    [
      "Jayashil Suvarna",
      "",
      "",
      "0 of 9",
      "30 Apr",
      "",
      "",
      "30 Jun",
      ["PD", "PD"],
      "7427 - Sr. SQL Developer | data",
      "Accenture Solutions",
    ],
    [
      "Indra Goel",
      "",
      "",
      "0 of 2",
      "—",
      "",
      "",
      "01 Nov",
      ["PD", "PD"],
      "7427 - Sr. SQL Developer | data",
      "Accenture Solutions",
    ],
    [
      "Vareesh Shandilya",
      "",
      "",
      "0 of 46",
      "19 Dec",
      "",
      "",
      "18 Jan",
      ["PN", "VJ"],
      "15384 - Javascript Master",
      "Accenture",
    ],
    [
      "Pratik Kadoli",
      "",
      "",
      "1 of 70",
      "02 Sep",
      "",
      "",
      "02 Oct",
      ["PD", "AK"],
      "13727 - test jd",
      "Edicent Technology",
    ],
    [
      "Samarth Saxena",
      "",
      "",
      "2 of 14",
      "29 May",
      "",
      "",
      "15 Mar",
      ["AS"],
      "6964 - automation test engg cl",
      "AXIS",
    ],
    [
      "Pulkit Garg",
      "",
      "",
      "1 of 49",
      "29 Aug",
      "",
      "",
      "22 Aug",
      ["PD", "AS"],
      "14429 - test offer Budget/look",
      "Edicent Technology",
    ],
    [
      "Vivek Jade",
      "",
      "",
      "1 of 14",
      "24 Oct",
      "",
      "",
      "23 Nov",
      ["VJ", "PD"],
      "15138 - Testing Dice",
      "Testing Parent Entity",
    ],
    [
      "Olivia Mitchell",
      "",
      "",
      "0 of 60",
      "06 Jun",
      "",
      "",
      "06 Jul",
      ["VS"],
      "14661 - Ethical AI specialist",
      "BA",
    ],
    [
      "Freya Nordin",
      "",
      "",
      "0 of 45",
      "03 Jun",
      "",
      "",
      "29 Jun",
      ["VS"],
      "14661 - Ethical AI specialist",
      "BA",
    ],
    [
      "Palka Sethi",
      "",
      "",
      "0 of 59",
      "24 Oct",
      "",
      "",
      "23 Nov",
      ["PD", "PD"],
      "11108 - testing 444444",
      "TCS",
    ],
    [
      "Nisha Sonawane",
      "",
      "",
      "8 of 25",
      "25 Jul",
      "",
      "",
      "31 Aug",
      ["BJ", "AK"],
      "11899 - re check",
      "Artificial Intelligence",
    ],
  ],

  pagination: {
    enabled: true,
    limit: 12,
  },

  sort: true,
  search: true,

  className: {
    table: "table table-bordered table-hover align-middle text-center",
    th: "table-primary small",
    td: "small",
  },
}).render(document.getElementById("atsTable"));
