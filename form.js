// 🔒 Protect route
if (!localStorage.getItem("role")) {
    window.location.href = "index.html";
  }
  
  let vouchers = JSON.parse(localStorage.getItem("vouchers")) || [];
  let editIndex = localStorage.getItem("editIndex");
  
  // 🧠 Clear default narration
  function clearNarration() {
    const input = document.getElementById("narration");
    if (input.value === "On Account") {
      input.value = "";
    }
  }
  
  // ➕ Add row
  function addRow(account = "", amount = "", tds = "No", tdsType = "") {
    const row = document.createElement("tr");
  
    row.innerHTML = `
      <td>
        <select>
          <option ${account==="Cash"?"selected":""}>Cash</option>
          <option ${account==="Bank"?"selected":""}>Bank</option>
        </select>
      </td>
      <td>
        <input type="number" class="amt" value="${amount}" oninput="calculateTotals()">
      </td>
      <td>
        <select onchange="handleTDS(this)">
          <option ${tds==="No"?"selected":""}>No</option>
          <option ${tds==="Yes"?"selected":""}>Yes</option>
        </select>
      </td>
      <td class="tdsType">
        ${tds==="Yes" ? `
          <select>
            <option ${tdsType==="A"?"selected":""}>A</option>
            <option ${tdsType==="B"?"selected":""}>B</option>
          </select>` : ""}
      </td>
      <td>
        <button onclick="removeRow(this)">X</button>
      </td>
    `;
  
    document.getElementById("rowsTable").appendChild(row);

    setTimeout(() => {
      row.querySelector("select").focus();
    }, 50);
  }
  
  // ❌ Remove row
  function removeRow(btn) {
    btn.closest("tr").remove();
    calculateTotals();
  }
  
  // 🔁 Handle TDS
  function handleTDS(select) {
    const cell = select.parentElement.nextElementSibling;
  
    if (select.value === "Yes") {
      cell.innerHTML = `
        <select>
          <option>A</option>
          <option>B</option>
        </select>
      `;
    } else {
      cell.innerHTML = "";
    }
  }
  
  // ➗ Calculate totals
  function calculateTotals() {
    const amounts = document.querySelectorAll(".amt");
    let total = 0;
  
    amounts.forEach(a => {
      total += Number(a.value) || 0;
    });
  
    const type = document.getElementById("voucherType").value;
  
    if (type === "Payment") {
      document.getElementById("dr").innerText = total;
      document.getElementById("cr").innerText = 0;
    } else {
      document.getElementById("cr").innerText = total;
      document.getElementById("dr").innerText = 0;
    }
  }
  
  // 💾 Save or Update
  function saveVoucher() {
    const date = document.getElementById("date").value;
    const type = document.getElementById("voucherType").value;
    const narration = document.getElementById("narration").value;
    const debit = document.getElementById("dr").innerText;
    const credit = document.getElementById("cr").innerText;
  
    const voucher = { date, type, narration, debit, credit };
  
    if (editIndex !== null) {
      vouchers[editIndex] = voucher;
      localStorage.removeItem("editIndex");
    } else {
      vouchers.push(voucher);
    }
  
    localStorage.setItem("vouchers", JSON.stringify(vouchers));
  
    alert("Saved successfully");
    window.location.href = "dashboard.html";
  }
  
  // ✏️ Prefill (Edit Mode)
  if (editIndex !== null) {
    const v = vouchers[editIndex];
  
    document.getElementById("date").value = v.date;
    document.getElementById("voucherType").value = v.type;
    document.getElementById("narration").value = v.narration;
  
    addRow();
  
    calculateTotals();
  } else {
    addRow(); 
  }


document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
  
    const inputs = Array.from(
      document.querySelectorAll("input, select")
    );
  
    const index = inputs.indexOf(document.activeElement);
  
    if (index > -1) {
      e.preventDefault();
  
      // If last input → add new row
      if (index === inputs.length - 1) {
        addRow();
  
        // focus first field of new row
        setTimeout(() => {
          const newInputs = document.querySelectorAll("input, select");
          newInputs[newInputs.length - 5].focus();
        }, 50);
  
      } else {
        inputs[index + 1].focus();
      }
    }
  });