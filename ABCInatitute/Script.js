let baseFee = 0;
let discountEnabled = false;

function Date_selete() {
    const date = document.getElementById("receiptDate").value;
    document.getElementById("studentName").disabled = !date;
    document.getElementById("courses").disabled = !date;
}

function SelectCourse() {
    const course = document.getElementById("courses").value;

    document.getElementById("fee").disabled = !course;
    document.getElementById("cgst").disabled = !course;
    document.getElementById("sgst").disabled = !course;
    document.getElementById("GST").disabled = !course;
    document.getElementById("total").disabled = !course;

   
    baseFee = 0;
    document.getElementById("fee").value = "";
    document.getElementById("discount").value = "";
    calculate();
}


window.addEventListener("DOMContentLoaded", () => {

    document.getElementById("fee").addEventListener("input", function () {
        baseFee = Number(this.value) || 0;
        calculate();
    });

    document.getElementById("discount").addEventListener("input", calculate);
});

function toggleDiscount() {
    const discountInput = document.getElementById("discount");
    const btn = document.getElementById("discountBtn");
    const percentBox = document.getElementById("discountPercentBox");

    discountEnabled = !discountEnabled;

    if (discountEnabled) {
        discountInput.disabled = false;
        discountInput.classList.remove("bg-gray-100");
        btn.textContent = "Remove Discount";
        percentBox.classList.remove("hidden");
    } else {
        discountInput.value = "";
        discountInput.disabled = true;
        discountInput.classList.add("bg-gray-100");
        btn.textContent = "Apply Discount";
        percentBox.classList.add("hidden");

        document.getElementById("discountPercent").innerText = "0";
        document.getElementById("discountPrice").innerText = "0";
        document.getElementById("originalPrice").innerText = "0";
        document.getElementById("payFee").innerText = "0";
    }
    calculate();
}

function calculate() {
    let discount = 0;
    let percent = 0;

    if (discountEnabled) {
        discount = Number(document.getElementById("discount").value) || 0;

        if (discount > baseFee) {
            alert("Discount cannot be greater than Fee");
            document.getElementById("discount").value = "";
            discount = 0;
        }

        if (baseFee > 0) {
            percent = (discount / baseFee) * 100;
        }
    }

    const netFee = baseFee - discount;
    const cgst = netFee * 0.09;
    const sgst = netFee * 0.09;
    const gst = cgst + sgst;
    const total = netFee + gst;

    document.getElementById("cgst").value = cgst.toFixed(2);
    document.getElementById("sgst").value = sgst.toFixed(2);
    document.getElementById("GST").value = gst.toFixed(2);
    document.getElementById("total").value = total.toFixed(2);

    document.getElementById("discountPercent").innerText = percent.toFixed(2);
    document.getElementById("discountPrice").innerText = discount.toFixed(2);
    document.getElementById("cgstAmount").innerText = cgst.toFixed(2);
    document.getElementById("sgstAmount").innerText = sgst.toFixed(2);
    document.getElementById("gstAmount").innerText = gst.toFixed(2);
    document.getElementById("totalAmount").innerText = total.toFixed(2);    
    document.getElementById("originalPrice").innerText = baseFee.toFixed(2);
    document.getElementById("payFee").innerText = netFee.toFixed(2);
}
