function renderMenu(items) {

    var grid = document.getElementById('menu-grid');
    grid.innerHTML = '';

    for (var i = 0; i < items.length; i++) {

        var card = document.createElement('div');
        card.className = 'menu-card';

        card.innerHTML =
            '<div class="icon">' + items[i].icon + '</div>' +
            '<h3>' + items[i].name + '</h3>' +
            '<p>' + items[i].desc + '</p>' +
            '<div class="price">' + items[i].price + '</div>';

        grid.appendChild(card);
    }

}

function filterMenu(category, btn) {

    var allBtns = document.querySelectorAll('.filter-btn');
    for (var i = 0; i < allBtns.length; i++) {
        allBtns[i].classList.remove('active');
    }

    btn.classList.add('active');

    var filtered = [];

    if (category === 'all') {

        filtered = menuItems;

    } else {

        for (var j = 0; j < menuItems.length; j++) {
            if (menuItems[j].category === category) {
                filtered.push(menuItems[j]);
            }
        }

    }

    renderMenu(filtered);

}

function sendMessage() {

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();
    var msg = document.getElementById('form-msg');

    if (name === '' || email === '' || message === '') {
        msg.style.color = '#ff6b6b';
        msg.innerHTML = 'Please fill in all fields.';
        return;
    }

    if (email.indexOf('@') === -1) {
        msg.style.color = '#ff6b6b';
        msg.innerHTML = 'Please enter a valid email.';
        return;
    }

    msg.style.color = '#c8a97e';
    msg.innerHTML = 'Thanks, ' + name + '! We will get back to you soon.';

    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';

}

renderMenu(menuItems);