
// const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
// document.getElementById("date").setAttribute("max", today);

function calculate() {
    let dateText = document.getElementById("date").value;

    let date = new Date(dateText);

    let d1 = date.getDate();
    let m1 = date.getMonth();
    let y1 = date.getFullYear();
    // console.log(dateText);
    console.log(d1, m1, y1);
    let currdate = new Date();
    if(date > currdate){
        alert("babu future se aaye ho")
    }
    let d2 = currdate.getDate();
    let m2 = currdate.getMonth();
    let y2 = currdate.getFullYear();
    console.log(d2, m2, y2);
    let d;
    let m;
    let y;
    
    if (d1 >= d2) {
        d = d1 - d2;
    }
    else {
        d = d2 - d1;
    }
    if (m1 >= m2) {
        m = m1 - m2;
    }
    else {
        m = m2 - m1;
    }
    if (y1 <= y2) {
        y = y1 - y2;
    }
    
    if(date <= currdate){
    let box = document.getElementById("res");
    box.innerHTML = `
    <p>you are ${y} years ${m} months and ${d} days old</p>
    `
    }

}


