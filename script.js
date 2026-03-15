var users = {}
for (var i = 1; i <= 10; i++) {
    var name = prompt("Введите имя" + i)
    var age = +prompt("Введите Возраст" + i)
    users ["Пользователь " + i] = {
     name: name,
     age: age
    } 
}

for (var key in users) {
    console.log(key);
    console.log("Ваше имя " + users[key].name);
    console.log("Ваш возраст " + users[key].age);  
}

console.log(users);
