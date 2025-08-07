//Fetch Data from dummy API and display in console
async function fetchEmployee() {
    try {
        const response = await fetch("https://dummy.restapiexample.com/api/v1/employees");
        if (!response.ok) {
            throw new Error("Connection timed out");
        }
        const data = await response.json();
        console.log("Employee Data:", data)
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

fetchEmployee();