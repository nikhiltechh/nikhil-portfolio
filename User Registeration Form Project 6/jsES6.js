// constructor class

class Guvi{
    constructor(name,email,password){
        this.name=name
        this.email=email
        this.password=password
    }
}


class Display{

    // add data to table

    add(guvi){

        let tableBody=document.getElementById("tablebody")

        let uilist=`<tr>
<td>${guvi.name}</td>
<td>${guvi.email}</td>
<td>${guvi.password}</td>
</tr>`

        tableBody.innerHTML+=uilist

    }


    // clear form

    clear(){

        let guviForm=document.getElementById('registerform')

        guviForm.reset()

    }


    // validate form

    validate(guvi){

        if(guvi.name.length<2 || guvi.email.length<5 || guvi.password.length<6){
            return false
        }
        else{
            return true
        }

    }


    // show message

    show(type,displayMessage){

        let message=document.getElementById("showmessage")

        message.innerHTML=`<div class="alert alert-${type}" role="alert">
${displayMessage}
        </div>`

        setTimeout(function(){
            message.innerHTML=''
        },3000)

    }

}


// main function

let guviForm=document.getElementById('registerform')

guviForm.addEventListener('submit',guviFormSubmit)


function guviFormSubmit(e){

    console.log("form is getting submitted")

    let name=document.getElementById('name').value
    let email=document.getElementById('email').value
    let password=document.getElementById('password').value

    console.log(name,email,password)

    e.preventDefault()

    let data=new Guvi(name,email,password)

    console.log(data)

    let display=new Display()

    if(display.validate(data))
    {
        display.add(data)
        display.clear()
        display.show('success',"Registration is success")
    }
    else{
        display.show('danger',"Registration is failed please fill out the form properly...")
    }

}


// search functionality

let searchForm=document.querySelector('form[role="search"]')

searchForm.addEventListener('submit',function(e){

    e.preventDefault()

    let searchInput=searchForm.querySelector('input[type="search"]').value.toLowerCase()

    let tableRows=document.querySelectorAll('#tablebody tr')

    tableRows.forEach(function(row){

        let rowText=row.innerText.toLowerCase()

        if(rowText.includes(searchInput)){
            row.style.display=''
        }
        else{
            row.style.display='none'
        }

    })

})