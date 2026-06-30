function calculateage(){
    const today = new Date();
    const birthdateinput=document.getElementById("birthdate").value;
    const birthdateparts=birthdateinput.split("-");
    const birthday=birthdateparts[0];
    const birthmonth=birthdateparts[1]-1;
    const birthyear=birthdateparts[2];
    const birthdate=new Date(birthyear,birthmonth,birthday);

    const isvaliddate=(date) =>{
 return(
         Object.prototype.toString.call(date) === ["object Date"] && !isNaN(date)
        );
    };

    if(isvaliddate(birthdate)){
        alert("Invalid Date Format:Please Enter a valid date in DD-MM-YYYY format.");
        return;
    }

    }

















const agecalculatorform=document.getElementById("agecalculator");
agecalculatorform.addEventListener("submit",(event)=>{
    event.preventDefault();
    calculateage();
});


