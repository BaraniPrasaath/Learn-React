import React from "react";
import ReactDOM from "react-dom/client";

// const heading = React.createElement("div", { class: "card" },
//     [
//         React.createElement("div", { class: "card-header" },
//             React.createElement("h2", {}, "User Profile")
//         ),
//         React.createElement("div", { class: "card-body" },
//             [
//                 React.createElement("div", { class: "user-info" },
//                     [
//                         React.createElement("p", { class: "name" }, "Name: Barani"),
//                         React.createElement("p", { class: "e-mail" }, "email: barani@gmail.com")
//                     ]
//                 ),
//                 React.createElement("ul", { class: "skills" },
//                     [
//                         React.createElement("li", {}, "HTML"),
//                         React.createElement("li", {}, "Css"),
//                         React.createElement("li", {}, "JavaScript"),
//                         React.createElement("li", {}, "Problem Solving")
//                     ]
//                 )
//             ]
//         ),
//         React.createElement("div", { class: "card-footer" },
//             React.createElement("button", {}, "View Profile")
//         )
//     ]);

// console.log(heading);
// root.render(heading);


let element = (
    <div id="container">
        <h1>Its JSX React Element</h1>
    </div>
);

let Component = ()=> (
    <div>
        {element}
        <h1>Its JSX React Component</h1>
        <p>Functional Component</p>
    </div>
);

console.log(<Element/>);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Component />);

