const usersContainer = document.getElementById("users");

async function fetchUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        console.log(response) //Response

        // ❗ Fetch does NOT throw error for 404/500(Need to throw error explicitly for HTTP errors like 404/500)
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();
        console.log(users); //(10) [{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]
        usersContainer.innerHTML = "";

        users.forEach(user => {
            const card = document.createElement("div");
            card.className = "user-card";

            card.innerHTML = `
            <div class="name">${user.name}</div>
            <div class="email">${user.email}</div>
          `;

            usersContainer.appendChild(card);
        });

    } 
    catch (error) {
        usersContainer.className = "error";
        usersContainer.textContent = "Something went wrong ❌";
        console.error(error);
    }
}

fetchUsers();