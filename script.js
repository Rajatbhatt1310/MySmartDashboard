let eventArr = JSON.parse(localStorage.getItem("event")) || [];

document.querySelector("form").addEventListener("submit", getData);


displayTable(eventArr);


function getData(e) {
    e.preventDefault();

    let title = document.querySelector("#title").value;
    let date = document.querySelector("#date").value;
    let category = document.querySelector("#ctg").value;

    let eventObj = {
         title,
         date,
         category
    };

    eventArr.push(eventObj);
    localStorage.setItem("event", JSON.stringify(eventArr));

    displayTable(eventArr);
}


function displayTable(arr) {

    let tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    let emptyMsg = document.querySelector(".emptyMsg"); 

    if (arr.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }

    arr.forEach(function (el, index) {

        let row = document.createElement("tr");

        let td1 = document.createElement("td");
        td1.innerText = el.title;

        let td2 = document.createElement("td");
        td2.innerText = el.date;

        let td3 = document.createElement("td");
        td3.innerText = el.category;

        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";

        delBtn.addEventListener("click", function () {
            eventArr.splice(index, 1);
            localStorage.setItem("event", JSON.stringify(eventArr));
            displayTable(eventArr);
        });

        row.append(td1, td2, td3, delBtn);
        tbody.append(row);

    });
}


window.addEventListener("keydown", function (e) {
    document.getElementById("key-display").innerText = e.key;
});
