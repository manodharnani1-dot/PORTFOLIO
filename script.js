function changeColor() {
    let colors = [
        "linear-gradient(to right, #ff512f, #dd2476)",
        "linear-gradient(to right, #11998e, #38ef7d)",
        "linear-gradient(to right, #fc4a1a, #f7b733)",
        "linear-gradient(to right, #6a11cb, #2575fc)"
    ];

    let random = Math.floor(Math.random() * colors.length);
    document.body.style.background = colors[random];
}
