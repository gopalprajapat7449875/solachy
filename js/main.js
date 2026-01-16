 menu = document.querySelector('.menubtn')
let mobile = document.querySelector('.mobilemenu')
let close = document.querySelector('.clossheadding')
menu.addEventListener('click', () => {
    mobile.classList.add('opne')
let
})
close.addEventListener('click', () => {
    mobile.classList.remove('opne')
})


let btnn = document.querySelector('#btnn')
let btn = document.querySelector('#btn ')
let pop = document.querySelector('.mmm')
let rov = document.querySelector('#hhh')
let popform = document.querySelector('.popform')
btn.addEventListener('click', () => {
    pop.classList.add('active')
    popform.classList.add('activePopUp')


})
rov.addEventListener('click', () => {
    pop.classList.remove('active')
    popform.classList.remove('activePopUp')
})
btnn.addEventListener('click', () => {
    pop.classList.add('active')
    popform.classList.add('activePopUp')


})
rov.addEventListener('click', () => {
    pop.classList.remove('active')
    popform.classList.remove('activePopUp')
})


//--------------------------------------------------------------------//


// let btnn = document.querySelector('#btnn')
// let popn = document.querySelector('.mmm')
// let rovn = document.querySelector('#hhh')
// let popformn = document.querySelector('.popform')
// btnn.addEventListener('click', () => {
//     popn.classList.add('active')
//     popformn.classList.add('activePopUp')


// })
// rovn.addEventListener('click', () => {
//     popn.classList.remove('active')
//     popformn.classList.remove('activePopUp')
// })




// -----------------------------------sliader-----------------------------//





let img = [
    "/images/SOLACHEY-WIRES-updated.webp",
    "/images/HVAC-SUPPLIES-updated3.webp",
    "/images/ILLUMINATION-LIGHT-SOURCES-updated.webp",
    "/images/LED-FIXTURES-updated.webp",
    "/images/VENTILATION-PRODUCTS-updated.webp",
    "/images/Wiring-Accessories-updated.webp"

]


let change = document.querySelector('.head')

let iii = 0;

let rightbtn = document.querySelector('.rightbtn')


rightbtn.addEventListener('click', () => {
    if (iii == img.length - 1) {
        iii = 0;

    } else {
        iii++
    }
    change.style.background = `url(${img[iii]}) no-repeat `

})
let leftbtn = document.querySelector('.leftbtn')
leftbtn.addEventListener('click', () => {
    if (iii > 0) {
        iii--

    } else {
        iii = img.length - 1
    }
    change.style.background = `url(${img[iii]})no-repeat `
})
setInterval(() => {
    if (iii == img.length - 1) {
        iii = 0;

    } else {
        iii++
    }
    change.style.background = `url(${img[iii]} )no-repeat `

}, 4000)

// ----------------------------form-------------------------------

let formvalid = document.getElementById('enquryform')

formvalid.addEventListener('submit', (event) => {
    event.preventDefault()

    let value = event.target.querySelectorAll('input')

    value.forEach((v, i) => {
        if (v.value == "") {

            v.nextElementSibling.classList.remove('none')

        } else if (v.name == 'email') {
            if (!v.value.endsWith('@gmail.com')) {
                v.nextElementSibling.classList.remove('none')
            } else {
                v.nextElementSibling.classList.add('none')
            }
        } else {

            v.nextElementSibling.classList.add('none')
        }


        console.log("else condition", v.value)
        // if (v.name = 'email'   ) {
        //   
        // }






    });
})

//-------------------------------faq--------------------------------------------+


let faqarrey = [

    {
        question: "What is solachey?",
        answer: "From energy-efficient lighting to advanced HVAC systems, Solachey offers a unique mix of modern solutions, including exclusive pieces that can only be found ."
    },
    {
        question: "What solachey offers?",
        answer: "Solachey is a leading brand in the USA, specializing in modern lighting, illumination solutions, and HVAC supplies"
    },
    {
        question: "Why solachey is genuine?",
        answer: "At Solachey, we believe that great partnerships are built on trust, collaboration, and a shared vision for success."
    },
    {
        question: "Have solachey povide everyting about meters",
        answer: "Yes, solachey  povide everyting about meters"
    },
    {
        question: "What solachey offers?",
        answer: "Solachey is a leading brand in the USA, specializing in modern lighting, illumination solutions, and HVAC supplies"
    }

]

let need = 0
let content = document.querySelector('.faqcontener')

function getfaq(){
    let data = ''
    faqarrey.forEach((item,i)=> {
        data += `<div  class="faq" onclick="openanwer(${i})">
                <div class="question">
                    <h3>
                       ${item.question}
                    </h3>
                    <div>
                    ${
                        need==i
                        ?
                        `<i class="fa-solid fa-minus"></i>`
                        :
                        `<i class="fa-solid fa-plus"></i>`
                    }
                       
                    </div>
                </div>
                <p class="answer ${need==i? "" :'none'} ">
                    ${item.answer}
                </p>
            </div>`

    })
    content.innerHTML = data
}

let openanwer=(i)=>{
    if(need ==i){
        need =null
    }
    else{
        need=i
    }

   
   
getfaq()
}

getfaq()