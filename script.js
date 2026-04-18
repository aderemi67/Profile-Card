function updateTime() {
    const timeElement = document.getElementById("time");
    timeElement.textContent = Date.now();
};

//Run immediately (important for tests)
updateTime();

// Keep updating
setInterval(updateTime, 1000);