function find_specific_greeting(users, search_user) {
    for (let i = 0; i < users.length; i++) {
        if (users[i] === search_user) {
            return true;
        }
    }

    return false;
}

// Call with admin user
let users1 = ["john", "admin", "sarah"];
console.log(find_specific_greeting(users1, "admin"));

// Call without admin user
let users2 = ["john", "mike", "sarah"];
console.log(find_specific_greeting(users2, "admin"));