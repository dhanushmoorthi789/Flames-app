function removeCommon(str1, str2) {
    let arr1 = str1.split('');
    let arr2 = str2.split('');

    for (let i = 0; i < arr1.length; i++) {
        let index = arr2.indexOf(arr1[i]);
        if (index !== -1) {
            arr1[i] = null;
            arr2[index] = null;
        }
    }

    let count1 = arr1.filter(c => c !== null).length;
    let count2 = arr2.filter(c => c !== null).length;

    return count1 + count2;
}

function calculateFLAMES() {
    let name1 = document.getElementById('name1').value.toLowerCase().replace(/\s/g, '');
    let name2 = document.getElementById('name2').value.toLowerCase().replace(/\s/g, '');

    const output = document.getElementById('output');

    if (!name1 || !name2) {
        output.style.color = 'red';
        output.textContent = "Please enter both names!";
        return;
    }

    let count = removeCommon(name1, name2);

    let flames = ["Friends🫂", "Love💘", "Affection💕", "Marriage🫱🏻‍🫲🏼", "Enemy😈", "Sibling🧑🏼‍🤝‍👨🏻"];

    let index = 0;

    while (flames.length > 1) {
        index = (index + count - 1) % flames.length;
        flames.splice(index, 1);
    }

    let result = flames[0];

    output.style.color = 'green';

    output.classList.remove('result-animate');
void output.offsetWidth;
output.classList.add('result-animate');

output.innerHTML = "Relationship Status: <b>" + result + "</b>";

    changeBackground(result);
}

function changeBackground(result) {
    let bg = document.querySelector('.bg');

    switch (result) {
        case "Love💘":
            bg.style.backgroundImage = "url('./images/love.jpg')";
            break;
        case "Affection💕":
            bg.style.backgroundImage = "url('./images/affection.jpg')";
            break;
        case "Friends🫂":
            bg.style.backgroundImage = "url('./images/friends.jpg')";
            break;
        case "Marriage🫱🏻‍🫲🏼":
            bg.style.backgroundImage = "url('./images/marriage.jpg')";
            break;
        case "Enemy😈":
            bg.style.backgroundImage = "url('./images/enemy.jpg')";
            break;
        case "Sibling🧑🏼‍🤝‍👨🏻":
            bg.style.backgroundImage = "url('./images/siblings.jpg')";
            break;
        default:
            bg.style.backgroundImage = "url('./images/background.jpg')";
    }
}

document.getElementById('calculateBtn').addEventListener('click', calculateFLAMES);

document.getElementById('calculateBtn').addEventListener('click', function (e) {
    const button = e.currentTarget;

    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);

    circle.style.width = circle.style.height = diameter + "px";
    circle.style.left = e.offsetX - diameter / 2 + "px";
    circle.style.top = e.offsetY - diameter / 2 + "px";
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();

    button.appendChild(circle);
});