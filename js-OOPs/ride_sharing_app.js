class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}
class Driver extends User {
  constructor(name, rating, vehicle) {
    super(name, rating);
    this.vehicle = vehicle;
  }
}
class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }
  calculateFare() {
    if (!this.distance || this.distance < 0) throw "Invalid distance";
    return this.distance * 10;
  }
}
try {
  const trip = new Trip("A", "B", 12);
  console.log("Fare:", trip.calculateFare());
} catch (e) {
  console.log("Error:", e);
}
try {
  const trip2 = new Trip("A", "B", -5);
  console.log(trip2.calculateFare());
} catch (e) {
  console.log("Error:", e);
}
