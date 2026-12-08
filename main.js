
let expenseTracker = document.getElementById("expenseTracker")
let expenseName = document.getElementById("expenseName")
let expenseAmount = document.getElementById("expenseAmount")
let expenseCatogory = document.getElementById("expenseCatogory")
let expenseDate = document.getElementById("expenseDate")
let result = document.getElementById("result")
let editStatus = document.getElementById("editStatus")
let filterCatogory = document.getElementById("filterCatogory")
let filterExpenseApp = document.getElementById("filterExpenseApp")
           
let user= JSON.parse(localStorage.getItem('user')) ||[]

expenseTracker.addEventListener('submit',(e)=>{
    e.preventDefault()
   if(expenseName.value && expenseAmount.value && expenseCatogory.value && expenseDate.value){

    // edit 
    if(editStatus.value!==""){

        user[editStatus.value]={name : expenseName.value,
                amount : expenseAmount.value,
                catogory : expenseCatogory.value,
                date : expenseDate.value}

        // save to localstorage
    localStorage.setItem('user',JSON.stringify(user))
    displayExpense(user)
    }else{
        // add details to user
    user.push({name : expenseName.value,
                amount : expenseAmount.value,
                catogory : expenseCatogory.value,
                date : expenseDate.value})

            console.log(user);
    // save to localstorage
    localStorage.setItem('user',JSON.stringify(user))
    displayExpense(user)
    }

    // clear form
    expenseName.value=""
    expenseAmount.value=""
    expenseCatogory.value=""
    expenseDate.value=""
    editStatus.value=""
   }else{
    alert("fill the form")
   }
})

// filter 
filterExpenseApp.addEventListener('click',(e)=>{
    e.preventDefault()
    let filterExpense = user.filter(item=>item.catogory<filterCatogory.value)
    
    filterExpense.forEach((item,index)=>{
        result.innerHTML=""
        result.innerHTML +=`
        <tr>
                    <td>${index+1}</td>
                    <td>${item.name}</td>
                    <td>${item.account}</td>
                    <td>${item.catogory}</td>
                    <td>${item.date}</td>
                    <td>
                        <button class="px-4 py-1 bg-warning border-0">Edit</button>
                        <button onclick="editExpense(index)" class="px-4 py-1 bg-success border-0">Save</button>
                    </td>
                </tr>`
    })
})

// display function
function displayExpense(user){
    result.innerHTML =""
   user.forEach((item,index)=>{
    result.innerHTML += `
                <tr>
                    <td>${index+1}</td>
                    <td>${item.name}</td>
                    <td>${item.amount}</td>
                    <td>${item.catogory}</td>
                    <td>${item.date}</td>
                    <td>
                        <button onclick="editExpense(${index})" class="px-4 py-1 bg-warning border-0">Edit</button>
                        <button onclick="deleteExpense(${index})" class="px-4 py-1 bg-success border-0">Delete</button>
                    </td>
                </tr>`
   })
}
// delete
function deleteExpense(userIndex){
    user.splice(userIndex,1)
    localStorage.setItem('user',JSON.stringify(user))
    displayExpense(user)
}
// edit
function editExpense(userIndex){
   editStatus.value=userIndex
   let editObj = user[userIndex]
   expenseName.value = editObj.name
   expenseAmount.value = editObj.amount
   expenseCatogory.value = editObj.catogory
   expenseDate.value = editObj.date
}