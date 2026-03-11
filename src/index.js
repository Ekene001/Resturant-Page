// alert('my name is Ekene')
import './style.css'
import {homeContent} from './home.js'
import {menuContent} from './menu.js'
import {contactContent} from './contact.js'

export const renderUi = () => {
    const homeBtn = document.getElementById('Home')
    const menuBtn = document.getElementById('Menu')
    const contactBtn = document.getElementById('Contact')

    const clearContent = () => {
        const contentContainer = document.getElementById("content");
        contentContainer.innerHTML = '';
    }

    homeBtn.addEventListener('click', () => {
        clearContent()
        homeContent()
    })
    menuBtn.addEventListener('click', () => {
        clearContent()
        menuContent()
    })
    contactBtn.addEventListener('click', () => {
        clearContent()
        contactContent()
    })
}

homeContent()
renderUi()