function removeCommon(str1, str2) {
    let arr1 = str1.split('');
    let arr2 = str2.split('');

    for (let i = 0; i < arr1.length; i++) {
        let idx = arr2.indexOf(arr1[i]);
        if (idx !== -1) {
            arr1[i] = '';
            arr2[idx] = '';
        }
    }

    let newStr1 = arr1.filter(c => c !== '').join('');
    let newStr2 = arr2.filter(c => c !== '').join('');

    return newStr1.length + newStr2.length;
}

function calculateFLAMES() {
    let name1 = document.getElementById('name1').value.toLowerCase().replace(/\s/g, '');
    let name2 = document.getElementById('name2').value.toLowerCase().replace(/\s/g, '');

    if (!name1 || !name2) {

          const output = document.getElementById('output');
                output.style.color = 'red';
                output.textContent = "Please enter both names!";
                return;
        return;
    }

    let count = removeCommon(name1, name2);
    let flames = ["Friends🫂", "Love💘", "Affection💕", "Marriage🫱🏻‍🫲🏼", "Enemy😈", "Sibling🧑🏼‍🤝‍👨🏻"];

    while (flames.length > 1) {
        let removeIndex = (count % flames.length) - 1;

        if (removeIndex >= 0) {
            flames.splice(removeIndex, 1);
            flames = flames.slice(removeIndex).concat(flames.slice(0, removeIndex));
        } else {
            flames.pop();
        }
    }

    let result = flames[0];

    document.getElementById('output').innerHTML =
        "Relationship Status: <b>" + result + "</b>";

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
