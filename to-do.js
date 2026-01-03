let input=document.querySelector(".input");
let sumbit=document.querySelector(".add");
let tasksdiv= document.querySelector(".tasks");


//Empty Array 
let arrayOfTasks=[] ;



   if(localStorage.getItem("tasks"))
   {
    arrayOfTasks=JSON.parse(localStorage.getItem("tasks"))
   }
getDatafromlocalstorge();



sumbit.onclick=  function()
{
    if(input.value !== "") 
    {
     addTaskToArray(input.value) //Add task to Array of tasks    
       input.value = "";  
    }
      
} ;
  
  function  addTaskToArray(taskText)
{
    //task data
    const task ={
    id: Date.now(),
    title: taskText ,
    completed: false,
  };
  arrayOfTasks.push(task) ;
  //ِAdd tasks to pagefrom
    addElementToPageFrom(arrayOfTasks);
    //Add tasks to Local storge 
    addDataToLocalstorgeFromArraytasks(arrayOfTasks)
}


     function addElementToPageFrom(arrayOfTasks)
     {
        //creat main div
        tasksdiv.innerHTML=" ";
        arrayOfTasks.forEach((task)=> {
            let div=document.createElement("div");
            div.className= "task";

            // اختبرت اذا التاسك تم اضافته 
            if(task.completed)
            {
                div.className="task done";
            }
            div.setAttribute("data-id", task.id) ;
            div.appendChild(document.createTextNode(task.title))

              // creat delet button
            let span=document.createElement("span");
                span.className= "del";
               span.appendChild(document.createTextNode(" Delet "));
               //اضافة الزر للحاوية الأساسية 
                div.appendChild(span);
                //Add task div to main div 
                tasksdiv.appendChild(div);
                  
        });
     }



     function  addDataToLocalstorgeFromArraytasks(arrayOfTasks)
     {
      window.localStorage.setItem("tasks" , JSON.stringify(arrayOfTasks))
     }


    function getDatafromlocalstorge( arrayOfTasks)
    {
         let data = window.localStorage.getItem("tasks")
        if(data)
        {
        let tasks= JSON.parse(data);
        addElementToPageFrom(tasks)
        }
      
    } 




    tasksdiv.addEventListener("click", (e)=>
    {
        if(e.target.classList.contains("del"))
        {
                //إزالة العنصر من الذاكرة 
            deletTaskWith( e.target.parentElement.getAttribute("data-id"));
            //إزالةالعنصر من الصفحة 
           e.target.parentElement.remove();


           //check task done
           if(e.target.classList.contains("done"))
           {
              toggleStatusTaskWith(e.target.getAttribute("data-id"));
           // Toggle Done Class
             e.target.classList.toggle("done");
           }

        }
    
    }
)
 // دالة ازالة التاسك من الذاكرة 

    function deletTaskWith(taskId)
    {


//          // For Explain Only
//  for (let i = 0; i < arrayOfTasks.length; i++) {
//      console.log(`${arrayOfTasks[i].id} === ${taskId}`);
// }
         arrayOfTasks = arrayOfTasks.filter((task) => task.id != taskId);
    addDataToLocalstorgeFromArraytasks(arrayOfTasks);
}


 
function toggleStatusTaskWith(taskId) {
  for (let i = 0; i < arrayOfTasks.length; i++) {
    if (arrayOfTasks[i].id == taskId) {
      arrayOfTasks[i].completed == false ? (arrayOfTasks[i].completed = true) : (arrayOfTasks[i].completed = false);
    }
  }
  addDataToLocalStorageFrom(arrayOfTasks);
}