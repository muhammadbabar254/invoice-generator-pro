const client = document.getElementById("client");
const service = document.getElementById("service");
const amount = document.getElementById("amount");

const addBtn = document.getElementById("addBtn");
const downloadBtn = document.getElementById("downloadBtn");

const invoiceBox = document.getElementById("invoiceBox");
const totalEl = document.getElementById("total");

let items = [];

addBtn.addEventListener("click", () => {

    if (!client.value || !service.value || !amount.value) {
        alert("Please fill all fields");
        return;
    }

    items.push({
        client: client.value,
        service: service.value,
        amount: Number(amount.value)
    });

    renderInvoice();
});

function renderInvoice() {

    invoiceBox.innerHTML = "";

    let total = 0;

    items.forEach((item, index) => {

        total += item.amount;

        invoiceBox.innerHTML += `
        <div style="padding:10px;border-bottom:1px solid #333">
            <p><b>${item.service}</b></p>
            <small>${item.client}</small>
            <p>$${item.amount}</p>
        </div>
        `;
    });

    totalEl.textContent = total;
}

downloadBtn.addEventListener("click", () => {

    let content = `
    Invoice\n\n
    ${items.map(i => `${i.service} - $${i.amount}`).join("\n")}
    \nTotal: $${items.reduce((a,b)=>a+b.amount,0)}
    `;

    const blob = new Blob([content], {type:"text/plain"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "invoice.txt";
    link.click();
});