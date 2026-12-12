/**
 * Show the menu of the clicked day and hide the menus of the other days
 * @param {object} event - The DOM event
 */
function showMenu(event) {
    event.preventDefault();

    var currentTab = event.currentTarget;
    var tabs = document.querySelectorAll('#mensa-days .nav-link');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }

    var menus = document.querySelectorAll('#mensa-menus .tab-pane');
    for (var j = 0; j < menus.length; j++) {
        menus[j].classList.remove('active');
    }

    currentTab.classList.add('active');
    document.querySelector(currentTab.getAttribute('href')).classList.add('active');
}

document.addEventListener('DOMContentLoaded', function() {
    var tabs = document.querySelectorAll('#mensa-days .nav-link');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener('click', showMenu, false);
    }
}, false);
