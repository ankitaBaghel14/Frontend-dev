class product{
    constructor(id,name,price,category){
        this.id=id;
        this.name=name;
        this.price=price;
        this.category=category;
    }

    Discount(persent){
        this.price=this.price-(this.price *(persent/100));
    }

    details(){
        return`
        Id: ${this.id},
        Name: ${this.name},
        Price:${this.price},
        Category:${this.category}
        `
    }
}


const products=[
    new product(1,"Laptop",50000,"Electronics"),
     new product(2,"Keyboard",500,"Accessories"),
      new product(3,"Shoes",1500,"Fashion"),
];

products.forEach(p=>p.Discount(11));
console.log("Products above 1000:");
const expenProducts=products.filter(p=> p.price>1000);
expenProducts.forEach(p => console.log(p.details()));