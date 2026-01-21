# Employee Salary Calculator Notes

## HTML Inputs Overview

| Input | ID | Notes |
|-------|----|-------|
| Year | `Year` | Only 4-digit positive numbers. Shows "Leap Year" if applicable. Enables month selection when valid. |
| Month | `month` | Disabled until Year is valid. Determines total days in month. |
| Total Days in Month | `tdin` | Auto-filled based on month & leap year. Read-only. |
| Employee Per Day Salary | `epds` | Positive numbers only. |
| Employee Present Days | `epd` | Positive numbers only. Calculates absent days automatically. |
| Employee Absent Days | `ead` | Calculated as `Total Days - Present Days`. Read-only. |
| Allow CL | `.radio_btn` | Radio buttons Yes/No. If No, CL fields are reset. If Yes, CL fields appear. |
| Enter CL Days | `ecd` | Only enabled if CL = Yes. Positive numbers only. |
| Total Present Days | `etpd` | Calculated as `Present Days + CL Days`. Read-only. |
| Total Absent Days | `etad` | Calculated as `Absent Days - CL Days`. Read-only. |
| Employee Basic Salary | `ebs` | Calculated as `Per Day Salary * Total Present Days`. Disabled until inputs valid. |
| Additional Allowances (%) | `hr`, `travel`, `sd`, `mb`, `food` | Each is a percentage. Only positive numbers allowed. |
| Addition Salary Amount | `asa` | Sum of all allowances applied to basic salary. Read-only. |
| Employee Total Salary | `ets` | Basic salary + allowances. Read-only. |

---

## Key JavaScript Logic

1. **Positive Numbers Only**  
   - All numeric fields (`Year, epds, epd, hr, travel, sd, mb, food, ecd`) allow **only digits 0-9**.  

2. **Leap Year Handling**  
   - If year is valid 4-digit:  
     - `Leap Year` text shows if `(year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)`  
     - February total days updated accordingly (28 or 29).  

3. **Month Days Calculation**  
   - Array `monthDays = [31,28,31,30,31,30,31,31,30,31,30,31]`  
   - When month selected, `tdin` auto-filled. Leap year adjustment for February.  

4. **Absent Days Calculation**  
   - `ead = tdin - epd`  
   - Automatically updates on `epd` input. Cannot be negative.  

5. **CL Logic**  
   - If **CL = Yes**:  
     - `#cl_day` div shows  
     - Enter CL Days (`ecd`) allowed  
     - Total Present Days = `epd + CL Days`  
     - Total Absent Days = `ead - CL Days`  
     - Basic salary recalculated  
   - If **CL = No**:  
     - `#cl_day` hidden  
     - `ecd`, `etpd`, `etad` reset to blank  
     - Basic salary = `epds * epd`  

6. **Additional Allowances**  
   - For each allowance: `(percentage * basicSalary) / 100`  
   - Updates total addition (`asa`) and total salary (`ets`) automatically.  

7. **Total Salary Calculation**  
   - `Total Salary = Basic Salary + Total Addition`  
   - Updated whenever CL days or allowances change.  

---

## User Interaction Flow

1. Enter **Year** → Leap Year check → Month enabled  
2. Select **Month** → Total Days auto-filled → Enable Salary & Days inputs  
3. Enter **Per Day Salary** & **Present Days** → Absent Days calculated  
4. Choose **Allow CL** → CL fields appear if Yes, reset if No  
5. Enter **CL Days** → Total Present/Absent recalculated → Basic Salary updated  
6. Enter **Additional Allowances** → Addition amount & Total Salary updated  

---

## Notes

- Negative numbers are **not allowed** anywhere.  
- All calculations **update in real-time** on input changes.  
- CL fields reset automatically when CL is set to No.  
- Leap Year indicator appears **next to Year input**.  
- Basic salary, addition, and total salary fields are **read-only** until calculated.
