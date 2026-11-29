
const timeButton = document.getElementById("timeBtn");
const result = document.getElementById("result");

timeButton.addEventListener("click", async () => {

    timeButton.disabled = true;
    timeButton.textContent = "Loading...";

    result.textContent = "Fetching server time...";

    try {
        const response = await fetch("/api/time");

        if (!response.ok) {
            throw new Error("Server error");
        }

        const data = await response.json();

        result.textContent = "Server Time: " + data.time;

    } catch (error) {

        result.textContent = "Could not connect to server.";

    } finally {

        timeButton.disabled = false;
        timeButton.textContent = "Get Server Time";

    }

});
