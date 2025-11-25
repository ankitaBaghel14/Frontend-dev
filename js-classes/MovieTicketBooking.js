const nameReg = /^[A-Za-z ]+$/;
const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
const seatReg = /^([1-9]|10)$/;

function bookTicket(name, email, seats) {
    if (!nameReg.test(name)) return console.log("Invalid name!");
    if (!emailReg.test(email)) return console.log("Invalid email!");
    if (!seatReg.test(seats)) return console.log("Seats must be 1–10!");

    const booking = { name, email, seats };
    console.log("Ticket Booked:", booking);
}

bookTicket("Ankita", "ankita@gmail.com", 4);
