const user = {
    name: "Ankita",
    showName: () => {
        console.log(this.name)
    }
}

user.showName()

const user2 = {
    name: "Ankita",
    showName: function() {
        console.log(this.name)
    }
}

user2.showName()
