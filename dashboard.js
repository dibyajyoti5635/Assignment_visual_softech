// 🔒 Protect route
if (!localStorage.getItem("role")) {
    window.location.href = "index.html";
  }
  
  // Load vouchers
  let vouchers = JSON.parse(localStorage.getItem("vouchers")) || [];
  
  // Initial render
  render(vouchers);
  
  // 🧾 Render Table
  function render(data) {
    const table = document.getElementById("table");
    table.innerHTML = "";
  
    data.forEach((v, i) => {
      table.innerHTML += `
        <tr>
          <td>${v.date}</td>
          <td>${v.type}</td>
          <td>${v.narration}</td>
          <td>${v.debit}</td>
          <td>${v.credit}</td>
          <td>${getActions(i)}</td>
        </tr>
      `;
    });
  }
  
  // 🎭 Role-based Actions
  function getActions(i) {
    const role = localStorage.getItem("role");
  
    if (role === "admin") {
      return `
        <button onclick="editVoucher(${i})">Edit</button>
        <button onclick="deleteVoucher(${i})">Delete</button>
      `;
    }
    return `<span>View Only</span>`;
  }
  
  // ➕ Go to form
  function goToForm() {
    window.location.href = "form.html";
  }
  
  // ✏️ Edit
  function editVoucher(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "form.html";
  }
  
  // 🗑 Delete
  function deleteVoucher(index) {
    if (confirm("Are you sure you want to delete?")) {
      vouchers.splice(index, 1);
      localStorage.setItem("vouchers", JSON.stringify(vouchers));
      render(vouchers);
      alert("Deleted successfully");
    }
  }
  
  // 🚪 Logout
  function logout() {
    localStorage.clear();
    window.location.href = "index.html";
  }
  
  // 🔍 Apply Filters
  function applyFilters() {
    let filtered = [...vouchers];
  
    const fromDate = document.getElementById("fromDate").value;
    const toDate = document.getElementById("toDate").value;
    const type = document.getElementById("filterType").value;
    const search = document.getElementById("searchText").value.toLowerCase();
  
    // Date filter
    if (fromDate) {
      filtered = filtered.filter(v => new Date(v.date) >= new Date(fromDate));
    }
  
    if (toDate) {
      filtered = filtered.filter(v => new Date(v.date) <= new Date(toDate));
    }
  
    // Type filter
    if (type) {
      filtered = filtered.filter(v => v.type === type);
    }
  
    // Search filter
    if (search) {
      filtered = filtered.filter(v =>
        v.narration.toLowerCase().includes(search)
      );
    }
  
    render(filtered);
  }