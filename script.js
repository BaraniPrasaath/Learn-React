const heading = React.createElement("div", { class: "card" },
    [
        React.createElement("div", { class: "card-header" },
            React.createElement("h2", {}, "User Profile")
        ),
        React.createElement("div", { class: "card-body" },
            [
                React.createElement("div", { class: "user-info" },
                    [
                        React.createElement("p", { class: "name" }, "Name: Alice"),
                        React.createElement("p", { class: "e-mail" }, "Email: alice@gmail.com"),
                    ]
                ),
                React.createElement("ul", { class: "skills" },
                    [
                        React.createElement("li", {}, "HTML"),
                        React.createElement("li", {}, "Css"),
                        React.createElement("li", {}, "JavaScript")
                    ]
                )
            ]
        ),
        React.createElement("div", { class: "card-footer" },
            React.createElement("button", {}, "View Profile")
        )
    ]);

console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
