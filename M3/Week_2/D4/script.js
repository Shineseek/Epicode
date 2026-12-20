//Funzione chiudi apri sezione//
function closeOpenSection() {
    const btnToggle = document.querySelectorAll(".toggle-btn")
    /*console.log(btnToggle);*/
    btnToggle.forEach(element => {
        element.addEventListener("click", () => {
            element.parentElement.nextElementSibling.classList.toggle("d-none")
        } )
    });
}

//Funzione conta viaggi//
function counterTravel() {
    const counterBadge = document.getElementById("bCount")
    const qtClass = document.querySelectorAll(".viaggio").length
    /*console.log(counterBadge)
    console.log(qtClass)*/
    counterBadge.innerText = "Viaggi totali " + qtClass

}

// Funzione Modale Contattaci//
function contactEmail() {
    const btnContact = document.getElementById("contactBtn")
    const msgContainer = document.getElementById("contactModal")
    const modal = new bootstrap.Modal(msgContainer)
    /*console.log(btnContact)
    console.log(msgContainer)*/
    btnContact.addEventListener("click", () => {
        modal.show()
    })

}

//Funzione rimuovi cards (Viaggi)//
function removeCards() {
    const btnRemove = document.getElementById("removeBtn")
    const cardsList = document.querySelectorAll(".viaggio")
    /*console.log(cardsList)*/
    btnRemove.addEventListener("click", () => {
        cardsList.forEach(element => {
            element.remove()

        })
        counterTravel()  
    })
    
}


closeOpenSection()
counterTravel()
contactEmail()
removeCards()