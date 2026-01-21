document.addEventListener("DOMContentLoaded", function() {

    // --- Allow only positive numbers ---
    const numericFields = ["Year","epds","epd","hr","travel","sd","mb","food","ecd"];
    numericFields.forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener("input", function() {
            this.value = this.value.replace(/[^0-9]/g,'');
        });
    });

    const yearInput = document.getElementById("Year");
    const monthSelect = document.getElementById("month");
    const leapMsg = document.querySelector(".select_error");
    const tdin = document.getElementById("tdin");
    const epds = document.getElementById("epds");
    const epd = document.getElementById("epd");
    const ead = document.getElementById("ead");
    const ebs = document.getElementById("ebs");
    const clRadios = document.querySelectorAll(".radio_btn");
    const clDayDiv = document.getElementById("cl_day");
    const ecd = document.getElementById("ecd");
    const etpd = document.getElementById("etpd");
    const etad = document.getElementById("etad");

    const allowanceIds = ["hr","travel","sd","mb","food"];
    const allowanceNumIds = { hr: "hr_num", travel: "travel_num", sd: "sd_num", mb: "mb_num", food: "food_num" };

    const asa = document.getElementById("asa");
    const ets = document.getElementById("ets");

    // --- Leap Year & Month Enable ---
    yearInput.addEventListener("keyup", function(){
        const year = yearInput.value;
        if(year.length === 4){
            monthSelect.disabled = false;
            const y = parseInt(year);
            if((y%4===0 && y%100!==0) || (y%400===0)){
                leapMsg.textContent = "Leap Year";
            } else {
                leapMsg.textContent = "";
            }
        } else {
            monthSelect.disabled = true;
            monthSelect.value = "";
            tdin.value = "";
            tdin.disabled = true;
            epds.value = "";
            epds.disabled = true;
            epd.value = "";
            epd.disabled = true;
            ead.value = "";
            ead.disabled = true;
            clRadios.forEach(r => r.disabled = true);
            leapMsg.textContent = "";
        }
    });

    // --- Month Days Calculation ---
    const monthDays = [31,28,31,30,31,30,31,31,30,31,30,31];

    monthSelect.addEventListener("change", function(){
        const year = parseInt(yearInput.value) || 0;
        const monthIndex = parseInt(monthSelect.value) - 1;
        if(monthIndex >= 0){
            let days = monthDays[monthIndex];
            if(monthIndex === 1 && ((year%4===0 && year%100!==0) || (year%400===0))){
                days = 29; // February leap year
            }
            tdin.value = days;
            tdin.disabled = false;
            epds.disabled = false;
            epd.disabled = false;
            ead.disabled = false;
            clRadios.forEach(r => r.disabled = false);
        } else {
            tdin.value = "";
            tdin.disabled = true;
        }
    });

    // --- Calculate Employee Absent Days ---
    epd.addEventListener("keyup", function(){
        const totalDays = parseInt(tdin.value) || 0;
        const presentDays = parseInt(epd.value) || 0;
        const absentDays = totalDays - presentDays;
        ead.value = absentDays >= 0 ? absentDays : 0;
    });

    // // --- CL Radio Buttons ---
    // clRadios.forEach(radio => {
    //     radio.addEventListener("click", function(){
    //         const allowCL = this.value;
    //         const salaryPerDay = parseInt(epds.value) || 0;
    //         const presentDays = parseInt(epd.value) || 0;
    //         ebs.disabled = false;
    //         if(allowCL==="no"){
    //             ebs.value = salaryPerDay * presentDays;
    //             clDayDiv.style.display = "none";
    //         } else {
    //             ebs.value = "";
    //             clDayDiv.style.display = "block";
    //         }
    //     });
    // });

    // --- CL Radio Buttons ---
clRadios.forEach(radio => {
    radio.addEventListener("click", function(){
        const allowCL = this.value;
        const salaryPerDay = parseInt(epds.value) || 0;
        const presentDays = parseInt(epd.value) || 0;
        ebs.disabled = false;

        if(allowCL === "no"){
            // Reset CL related fields
            clDayDiv.style.display = "none";
            ecd.value = "";
            etpd.value = "";
            etad.value = "";
            // Calculate basic salary without CL
            ebs.value = salaryPerDay * presentDays;
        } else {
            // Show CL fields if "Yes"
            clDayDiv.style.display = "block";
            ebs.value = "";
        }

        // Update total salary after CL selection
        calculateTotalSalary();
    });
});


    // --- CL Days Input ---
    ecd.addEventListener("keyup", function(){
        const cl = parseInt(ecd.value) || 0;
        const presentDays = parseInt(epd.value) || 0;
        const absentDays = parseInt(ead.value) || 0;
        const salaryPerDay = parseInt(epds.value) || 0;

        const totalPresent = presentDays + cl;
        const totalAbsent = absentDays - cl;

        etpd.value = totalPresent;
        etad.value = totalAbsent >= 0 ? totalAbsent : 0;

        ebs.value = totalPresent * salaryPerDay;

        calculateTotalSalary();
    });

    // --- Allowances ---
    allowanceIds.forEach(id => {
        const field = document.getElementById(id);
        field.addEventListener("keyup", function(){
            const percent = parseInt(field.value) || 0;
            const basicSalary = parseInt(ebs.value) || 0;
            document.getElementById(allowanceNumIds[id]).textContent = (percent * basicSalary)/100;
            calculateTotalSalary();
        });
    });

    // --- Calculate Total Salary ---
    function calculateTotalSalary(){
        const basicSalary = parseInt(ebs.value) || 0;
        let totalAddition = 0;
        allowanceIds.forEach(id => {
            totalAddition += parseInt(document.getElementById(allowanceNumIds[id]).textContent) || 0;
        });
        asa.value = totalAddition;
        ets.value = basicSalary + totalAddition;
    }

});
