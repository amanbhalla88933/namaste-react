const heading =React.createElement("div",{id:"parent"},[React.createElement("div",{id:"child"},
[React.createElement("h1",{},"HEllo from parent"),React.createElement("h2",{},"HEllo from h2 tag")]),React.createElement("div",{id:"child"},
[React.createElement("h1",{},"HEllo from parent"),React.createElement("h2",{},"HEllo from h2 tag")])]
               );

    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(heading);