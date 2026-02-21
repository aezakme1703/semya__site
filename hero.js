// const item = document.querySelectorAll('.hero__item-img')
// const card = document.querySelectorAll('.hero__item')
// const item1 = item[0]
// const card1 = card[0]
// const descr = card1.querySelector('.full__descr')
// item1.addEventListener('click', () => {
//     descr.classList.toggle('show')
//     card1.classList.toggle('opened')
// })


const items = document.querySelectorAll('.hero__item-img')
const cards = document.querySelectorAll('.hero__item')

items.forEach((item, index) => {
    item.addEventListener('click', () => {
        const currentCard = cards[index]
        const descr = currentCard.querySelector('.full__descr')
        
        // Убираем активные классы у всех карточек
        cards.forEach((item, id) => {
            if (id != index) {
                // item.style.transform = `scale(0.95)`
                // item.style.border = `none`
                item.classList.remove('opened')
                const descrOfItem = item.querySelector('.full__descr')
                if (descrOfItem && descrOfItem.classList) {
                    descrOfItem.classList.remove('show') 
                }
            }
        })
        
        // items.forEach((item, id) => {
        //     if (id != index) {
        //         item.style.border = `none`
        //     }
        //     else {

        //     }
        // })


        descr.classList.toggle('show')
        currentCard.classList.toggle('opened')


        // if (descr.classList.contains('show')) {
        //     item.style.border = `5px solid #D8CEDE`
        // }
        // else {
        //     item.style.border = `none`

        // }
        
    })
})