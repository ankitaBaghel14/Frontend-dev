class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}
MovieTicket.prototype.printTicket = function() {
  console.log(this.movieName, this.seatNo, this.price);
};
class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }
  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}
const t = new OnlineTicket("Avengers", "A12", 300, 50);
console.log("Total:", t.getTotalAmount());
t.printTicket();
