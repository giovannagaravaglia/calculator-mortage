const labelMortageType = document.querySelectorAll('.mortageType-label')
const inputMortageType = document.querySelectorAll('.mortageType-input')
const inputNumber = document.querySelectorAll('.inputNumber')

const btn = document.querySelector('.btn');
const monthlyRepayments = document.querySelector('.bottom-top__number');
const btnClear = document.querySelector ('.calculator-top__clear');
const inputs = document.querySelectorAll('.input')

const emptyResults = document.querySelector('.results-empty')
const startResults = document.querySelector('.results-start')





function repayment (mortageAmount, interest, mortageTerm){
    return mortageAmount * (interest * (1 + interest) ** mortageTerm) / ((1 + interest) ** mortageTerm - 1); 
}

function interestOnly (mortageAmount, interest){
    return mortageAmount * interest;
}

function Calculate (){
    let selected = document.querySelector('input[name="mortageType"]:checked').value;

    let mortageAmount = parseInt (document.getElementById('amount').value);
    let mortageTerm = parseInt(document.getElementById('mortageTerm').value) * 12;
    let interest = parseInt(document.getElementById('interest').value)/100/12;
    let total = document.querySelector ('.bottom-bottom__number')

    if (selected == 'interestOnly'){
       console.log(interestOnly(mortageAmount, interest));
       monthlyRepayments.textContent=`£${interestOnly(mortageAmount, interest)}`
       total.textContent = `£${Number((((repayment(mortageAmount, interest, mortageTerm)*mortageTerm)-mortageAmount)).toFixed(2)).toLocaleString('en-US') }`


    } else if (selected == 'repayment'){

        const repaymentt = Number(repayment(mortageAmount, interest, mortageTerm).toFixed(2));
        console.log(repayment(mortageAmount, interest, mortageTerm));
        monthlyRepayments.textContent=`£${repaymentt.toLocaleString('en-US')}`
        total.textContent = `£${Number((repaymentt*mortageTerm).toFixed(2)).toLocaleString('en-US')}`
    } else {
        console.log ('error')
    }

}

labelMortageType.forEach((label) =>{
    label.addEventListener('click', () =>{
        let selected = document.querySelector('input[name="mortageType"]:checked').value;

        console.log(selected)

    })

})

const reminder2 = document.querySelector('.reminder2');


btn.addEventListener ('click', () =>{

    inputNumber.forEach (input =>{
        const field = input.closest ('.container-inputs');
        const reminder = field.querySelector('.reminder');
        const simbol = field.querySelector ('.simbol');
        const inputSimbol = field.querySelector ('.inputSimbol')


        if (!input.value){
            reminder.style.visibility = 'visible'
            simbol.style.background = 'red';
            simbol.style.color = 'white';
            inputSimbol.style.border = '1px solid red'

        } else {
            reminder.style.visibility = 'hidden'
        }
        
    })



    const anyMarked = [...inputMortageType].some(imt => imt.checked)
    
    if (!anyMarked){
        reminder2.style.visibility = 'visible'
    } else {
        reminder2.style.visibility = 'hidden'
    }

   

    Calculate ();
    emptyResults.style.display = 'none';
    startResults.style.display = 'block'

})

btnClear.addEventListener ('click', ()=>{

    reminder2.style.visibility = 'hidden'

    inputs.forEach (input =>{


        const field = input.closest ('.container-inputs');
        const reminder = field.querySelector('.reminder');
        const simbol = field.querySelector ('.simbol');
        const inputSimbol = field.querySelector ('.inputSimbol')
        if (input.type === 'radio'){
            input.checked = false;
        } else {
            input.value = ''
            inputSimbol.style.border = '1px solid #6B93A8'
            simbol.style.background = '#E2F3FC'
            simbol.style.color = '#122E3F'
            reminder.style.visibility = 'hidden'
        }
    })
})













