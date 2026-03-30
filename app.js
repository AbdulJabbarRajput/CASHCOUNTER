function calculateChange() {
    const bill = parseFloat(document.getElementById("billAmount").value);
    const cash = parseFloat(document.getElementById("cashReceived").value);
    const errorDiv = document.getElementById("error-msg");
    const resultSection = document.getElementById("result-section");
    const tableBody = document.getElementById("denomination-table");
    const totalChangeSpan = document.getElementById("totalChange");

    // Reset UI
    errorDiv.innerText = "";
    resultSection.style.display = "none";
    tableBody.innerHTML = "";

    // Validation
    if (isNaN(bill) || isNaN(cash) || bill <= 0) {
        errorDiv.innerText = "Please enter valid amounts.";
        return;
    }

    if (cash < bill) {
        errorDiv.innerText = "Cash received is less than the bill amount!";
        return;
    }

    if (cash === bill) {
        errorDiv.innerText = "No change to return.";
        return;
    }

    // Logic for Denominations
    let changeAmount = cash - bill;
    totalChangeSpan.innerText = "$" + changeAmount.toFixed(2);
    
    // Array of available notes/coins (Standard USD/Universal denominations)
    const denominations = [100, 50, 20, 10, 5, 1];
    
    let remaining = Math.floor(changeAmount); // Only dealing with whole numbers for this logic

    denominations.forEach(note => {
        const count = Math.floor(remaining / note);
        
        if (count > 0) {
            remaining %= note; // Update remaining amount

            // Add row to table
            const row = `<tr>
                            <td>$${note}</td>
                            <td><strong>x ${count}</strong></td>
                         </tr>`;
            tableBody.innerHTML += row;
        }
    });

    resultSection.style.display = "block";
}